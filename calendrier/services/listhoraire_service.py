"""
Gére la prise de rendez-vous des patients
"""
from datetime import datetime, timedelta
from typing import List

from pytz import timezone

from Ortho_panel.models import Rendez_vous
from calendrier.models.querysets import liste_events
from calendrier.utils import time_to_datetime, datetime_to_string
from users.models import User


def check_overlap_event(*,
                        liste_event: dict,
                        debut_pause_midi: datetime,
                        fin_pause_midi: datetime,
                        heure: datetime,
                        rdv_duration: timedelta
                        ) -> datetime:
    """
  Parcours toutes les absences et rendez-vous et décale l'heure si celle-ci
  chevauche une absence ou un rendez-vous, ou si elle chevauche la pause du
  midi
  :return: la prochaine heure qui correspond à un crénaux vide
  """
    for event in liste_event:
        # met les heures des absences au timezone
        # de France et enlève l'offset de 1h
        event['debut'] = event['debut'].astimezone(
            timezone('Europe/Paris')).replace(
            tzinfo=timezone('Europe/Paris'))
        event['fin'] = event['fin'].astimezone(
            timezone('Europe/Paris')).replace(
            tzinfo=timezone('Europe/Paris'))
        if debut_pause_midi - rdv_duration < heure < fin_pause_midi:
            heure = fin_pause_midi
        if event['debut'] - rdv_duration < heure < event['fin']:
            heure = event['fin']
    if debut_pause_midi - rdv_duration < heure < fin_pause_midi:  # évite les
        # horaires durant la
        # pause du midi si on ne rentre pas dans la boucle
        heure = fin_pause_midi
    return heure


def liste_horaire(*,
                  ortho: User,
                  param: dict,
                  rdv_duration: timedelta,
                  annee: int,
                  mois: int,
                  jour: int
                  ) -> List:
    """
  Créer la liste des heures disponibles en fonctionn du début et fin de
  journée, de la durée de la pause du midi, et des absences ou rendez-vous
  présent pour un jour et une ortho donnée. Vérifie si le jour choisit est
  bien dans la plage horaire définis par l'ortho :param rdv_duration: duré
  du rendez-vous d'un patient donné
  :return: liste d'horaire disponible pour un rendez-vous
  """
    liste_heure = list()
    # On convertie tout en datetime car c'est plus simple
    debut_jour = time_to_datetime(param['horaire'].debut_jour, annee, mois,
                                  jour)
    fin_jour = time_to_datetime(param['horaire'].fin_jour, annee, mois, jour)
    debut_pause_midi = time_to_datetime(param['horaire'].debutPause_midi, annee,
                                        mois, jour)
    fin_pause_midi = time_to_datetime(param['horaire'].finPause_midi, annee,
                                      mois, jour)
    today = datetime.now(tz=timezone('Europe/Paris'))
    # On vérfiie que le jour choisit est bien dans les plage horaires
    if not today < debut_jour < today + timedelta(
            weeks=param['nb_semaineOuverte_rdv']):
        return liste_heure
    # On vérifie que le jour choisit n'est pas un jour off
    if param['horaire'].jourOnOff is False:
        return liste_heure

    liste_rdv_abs = liste_events(ortho=ortho, annee=annee, mois=mois, jour=jour)

    heure = debut_jour
    while heure + rdv_duration <= fin_jour:
        # Affichage des rendez-vous 24h avant
        if heure < today + timedelta(days=1):
            heure = heure + Rendez_vous.DUREE_RDV_DEFAULT
            continue
        heure = check_overlap_event(liste_event=liste_rdv_abs, heure=heure,
                                    debut_pause_midi=debut_pause_midi,
                                    fin_pause_midi=fin_pause_midi,
                                    rdv_duration=rdv_duration)
        if heure + rdv_duration <= fin_jour:
            liste_heure.append(datetime_to_string(heure))
        heure = heure + Rendez_vous.DUREE_RDV_DEFAULT
    return liste_heure
