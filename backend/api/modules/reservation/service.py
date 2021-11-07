from datetime import datetime, timedelta
from typing import List

import pytz
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from rest_framework.exceptions import ValidationError

from api.modules.event.rendez_vous.models import RendezVous
from api.modules.event.rendez_vous.serializers import RdvSerializer
from api.modules.event.rendez_vous.services import add_rdv
from api.modules.ortho.consumers import RDV_CANCELED, RDV_CREATED
from api.modules.patient.models import Patient
from api.modules.reservation.querysets import liste_events, get_param
from api.modules.reservation.tasks import send_rdv_cancel_email
from api.modules.reservation.utils import time_to_datetime
from api.modules.user.models import User


def prise_de_rdv(patient: Patient, debut: datetime) -> RendezVous:
    rdv = add_rdv(pris_par=RendezVous.Role.PATIENT, confirme=False,
                  debut=debut, commentaire='', patient=patient,
                  fin=debut + patient.details.rdv_duration)
    ortho = patient.details.ortho
    # notification à l'ortho que le patient a pris un rendez-vous
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CREATED,
            **RdvSerializer(rdv).data
        }
    )
    return rdv


def annulation_rdv(rdv: RendezVous, raison=''):
    if rdv.confirme is True and (
            datetime.now(tz=pytz.UTC) + timedelta(days=2)) > rdv.debut:
        raise ValidationError("Vous ne pouvez annuler un rendez-vous confirmé par votre orthophoniste moins de 48h avant.\
            Veuillez contacter directement votre orthophoniste.",
                              code='late-cancel')

    # notification à l'ortho que le patient a annulé un rendez-vous
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        rdv.patient.details.ortho.group_name,
        {
            "type": "ortho_notification",
            "event": RDV_CANCELED,
            **RdvSerializer(rdv).data,
            "raison": raison
        }
    )
    send_rdv_cancel_email.delay(rdv_id=rdv.id, raison=raison)


def check_overlap_event(liste_event: dict, debut_pause_midi: datetime,
                        fin_pause_midi: datetime,
                        heure: datetime, rdv_duration: timedelta) -> datetime:
    """
    Parcour toutes les absences et rendez-vous et décale l'heure si celle-ci chevauche
    une absence ou un rendez-vous, ou si elle chevauche la pause du midi
    """
    for event in liste_event:
        if debut_pause_midi - rdv_duration < heure < fin_pause_midi:
            heure = fin_pause_midi
        if event['debut'] - rdv_duration < heure < event['fin']:
            heure = event['fin']
    return heure


def liste_horaire(ortho: User, rdv_duration: timedelta, annee: int,
                  mois: int, jour: int) -> List:
    """
    Créer la liste des heures disponibles en fonctionn du début et fin de journée, de la durée
    de la pause du midi, et des absences ou rendez-vous présent pour un jour et une ortho donnée.
    Vérifie si le jour choisit est bien dans la plage horaire définis par l'ortho
    :param rdv_duration: duré du rendez-vous d'un patient donné
    :return: liste d'horaire disponible pour un rendez-vous
    """
    param = get_param(ortho=ortho, jour=jour, mois=mois, annee=annee)
    liste_heure = list()
    # On convertie tout en datetime car c'est plus simple
    debut_jour = time_to_datetime(param['horaire'].debut_jour, annee, mois,
                                  jour)
    fin_jour = time_to_datetime(param['horaire'].fin_jour, annee, mois, jour)
    debut_pause_midi = time_to_datetime(param['horaire'].debut_pause_midi,
                                        annee, mois, jour)
    fin_pause_midi = time_to_datetime(param['horaire'].fin_pause_midi, annee,
                                      mois, jour)
    today = datetime.now(tz=pytz.UTC)
    # On vérfiie que le jour choisit est bien dans les plage horaires
    if not today < debut_jour < today + timedelta(
            weeks=param['nb_semaine_ouverte_rdv']):
        return liste_heure
    # On vérifie que le jour choisit n'est pas un jour off
    if param['horaire'].jour_on_off is False:
        return liste_heure

    list_events = liste_events(ortho=ortho, annee=annee, mois=mois, jour=jour)

    heure = debut_jour
    while heure + rdv_duration <= fin_jour:
        # Affichage des rendez-vous 24h avant
        if heure < today + timedelta(days=1):
            heure = heure + RendezVous.DUREE_RDV_DEFAULT
            continue
        heure = check_overlap_event(liste_event=list_events,
                                    heure=heure,
                                    debut_pause_midi=debut_pause_midi,
                                    fin_pause_midi=fin_pause_midi,
                                    rdv_duration=rdv_duration)
        if debut_pause_midi - rdv_duration < heure < fin_pause_midi:  # évite les horaires durant la pause du midi
            heure = fin_pause_midi
        if heure + rdv_duration <= fin_jour:
            liste_heure.append(heure.strftime("%H:%M:%S"))
        heure = heure + RendezVous.DUREE_RDV_DEFAULT
    return liste_heure
