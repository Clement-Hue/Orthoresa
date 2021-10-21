from datetime import datetime, timedelta
from typing import Dict, Any

import pytz
from channels.db import database_sync_to_async
from django.db.models import Q
from pytz import timezone

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.parametre.models import ParametreOrtho
from Ortho_panel.modules.rendez_vous.models import RendezVous
from users.models import User
from .utils import date_with_timezone


def liste_daily_absences(*, ortho: User, annee: int, mois: int, jour: int) -> Absence:
    """
    Liste des absences d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des absences
    """
    date_borne_inf = datetime(year=annee, month=mois, day=jour, tzinfo=pytz.UTC)
    date_borne_sup = datetime(year=annee, month=mois, day=jour, tzinfo=pytz.UTC) + timedelta(days=1)
    liste_absence = Absence.objects.filter(
        Q(ortho=ortho),
        Q(debut__gt=date_borne_inf, debut__lt=date_borne_sup)
        | Q(fin__gt=date_borne_inf, fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf, fin__gt=date_borne_sup)).values("debut", "fin")
    return liste_absence


def liste_daily_rendezVous(*, ortho: User, annee: int, mois: int, jour: int) -> RendezVous:
    """
    Liste des rendez-vous d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des rendez-vous
    """
    date_borne_inf = datetime(year=annee, month=mois, day=jour, tzinfo=pytz.UTC)
    date_borne_sup = datetime(year=annee, month=mois, day=jour, tzinfo=pytz.UTC) + timedelta(days=1)
    liste_rendez_vous = RendezVous.objects.filter(
        Q(patient__details__ortho=ortho),
        Q(debut__gt=date_borne_inf, debut__lt=date_borne_sup)
        | Q(fin__gt=date_borne_inf, fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf, fin__gt=date_borne_sup)).values("debut", "fin")
    return liste_rendez_vous


def liste_events(*, ortho: User, annee: int, mois: int, jour: int):
    """
    Union des deux requéte liste_absence et liste_rendez_vous, trié par début croissant
    pour pouvoir décaler l'affichage des horaires disponible en fonction des absences
    et rendez-vous présent
    :param ortho: absence et rendez-vous de l'ortho
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des absences et rendez-vous trié par date de début croissant
    """
    liste_absence = liste_daily_absences(ortho=ortho, annee=annee, mois=mois, jour=jour)
    liste_rendezVous = liste_daily_rendezVous(ortho=ortho, annee=annee, mois=mois, jour=jour)
    liste_event = liste_absence.union(liste_rendezVous).order_by("debut")
    return liste_event


def get_patient_rdv(*,
                    patient: User,
                    ) -> RendezVous:
    """
    Liste des rendez-vous que le patient aura prochainement
    :param patient: patient
    :return: liste des futurs rendez-vous du patient
    """
    liste_rendezVous = RendezVous.objects.filter(patient=patient,
                                                 debut__gte=datetime.now(tz=timezone('Europe/Paris'))).order_by(
        "debut")
    return liste_rendezVous


def get_paramOrtho(*,
                   ortho: User,
                   jour: int,
                   mois: int,
                   annee: int
                   ) -> Dict[str, Any]:
    """
    Renvoie le nombre de semaine ouverte et les horaires du jour passé en paramètre
    :param ortho: orthophoniste 
    :param jour: jour de la data
    :param mois: mois de la data
    :param annee: annee de la data
    return: dict
    """
    date = date_with_timezone(annee, mois, jour)
    result = dict()
    if date.weekday() == 0:
        query = ParametreOrtho.objects.select_related("lundi").get(ortho=ortho)
        result['horaire'] = query.lundi
    elif date.weekday() == 1:
        query = ParametreOrtho.objects.select_related("mardi").get(ortho=ortho)
        result['horaire'] = query.mardi
    elif date.weekday() == 2:
        query = ParametreOrtho.objects.select_related("mercredi").get(ortho=ortho)
        result['horaire'] = query.mercredi
    elif date.weekday() == 3:
        query = ParametreOrtho.objects.select_related("jeudi").get(ortho=ortho)
        result['horaire'] = query.jeudi
    elif date.weekday() == 4:
        query = ParametreOrtho.objects.select_related("vendredi").get(ortho=ortho)
        result['horaire'] = query.vendredi
    elif date.weekday() == 5:
        query = ParametreOrtho.objects.select_related("samedi").get(ortho=ortho)
        result['horaire'] = query.samedi
    result['nb_semaine_ouverte_rdv'] = query.nb_semaine_ouverte_rdv
    return result


def get_jourOuvert(*,
                   ortho: User,
                   ) -> dict:
    """
    Renvoie le nombre de semaine ouvert et un tableau de jour indiquant lesquels
    sont ouvert par un boolean 
    """
    result = dict()
    query = ParametreOrtho.objects.select_related("lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi").get(
        ortho=ortho)
    result['jour_ouvert'] = [query.lundi.jour_on_off, query.mardi.jour_on_off, query.mercredi.jour_on_off,
                            query.jeudi.jour_on_off, query.vendredi.jour_on_off, query.samedi.jour_on_off]
    result['nb_semaine_ouverte_rdv'] = query.nb_semaine_ouverte_rdv
    return result


@database_sync_to_async
def get_patients_ortho(*, patient: User):
    """
    Obtient l'ortho du patient pour le websocket
    """
    try:
        user = User.objects.get(Ortho__patient=patient)
    except User.DoesNotExist:
        return None
    return user
