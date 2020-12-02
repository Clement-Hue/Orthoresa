from datetime import datetime, timedelta
from typing import Dict, Any

from channels.db import database_sync_to_async
from django.db.models import Q
from pytz import timezone

from Ortho_panel.models.absence import Absence
from Ortho_panel.models.parametre_ortho import ParametreOrtho
from Ortho_panel.models.rendez_vous import Rendez_vous
from calendrier.utils import date_with_timezone
from users.models.user import User


def liste_daily_absences(*, ortho: User, annee: int, mois: int, jour: int) -> Absence:
    """
    Liste des absences d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des absences
    """
    date_borne_inf = date_with_timezone(annee=annee, mois=mois, jour=jour)
    date_borne_sup = date_with_timezone(annee=annee, mois=mois, jour=jour) + timedelta(days=1)
    liste_absence = Absence.objects.filter(
        Q(ortho=ortho),
        Q(debut__gt=date_borne_inf, debut__lt=date_borne_sup)
        | Q(fin__gt=date_borne_inf, fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf, fin__gt=date_borne_sup)).values("debut", "fin")
    return liste_absence


def liste_daily_rdv(*, ortho: User, annee: int, mois: int, jour: int) -> Rendez_vous:
    """
    Liste des rendez-vous d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des rendez-vous
    """
    date_borne_inf = date_with_timezone(annee=annee, mois=mois, jour=jour)
    date_borne_sup = date_with_timezone(annee=annee, mois=mois, jour=jour) + timedelta(days=1)
    liste_rendez_vous = Rendez_vous.objects.filter(
        Q(patient__Patient__ortho=ortho),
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
    liste_rendezVous = liste_daily_rdv(ortho=ortho, annee=annee, mois=mois, jour=jour)
    liste_event = liste_absence.union(liste_rendezVous).order_by("debut")
    return liste_event


def get_patient_rdv(*,
                    patient: User,
                    ) -> Rendez_vous:
    """
    Liste des rendez-vous que le patient aura prochainement
    :param patient: patient
    :return: liste des futurs rendez-vous du patient
    """
    liste_rendezVous = Rendez_vous.objects.filter(patient=patient,
                                                  debut__gte=datetime.now(
                                                      tz=timezone('Europe/Paris'))).order_by(
        "debut")
    return liste_rendezVous


def get_param_ortho(*,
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
    result['nb_semaineOuverte_rdv'] = query.nb_semaineOuverte_rdv
    return result


def get_jour_ouvert(*,
                    ortho: User,
                    ) -> dict:
    """
    Renvoie le nombre de semaine ouvert et un tableau de jour indiquant lesquels
    sont ouvert par un boolean 
    """
    result = dict()
    query = ParametreOrtho.objects.select_related("lundi", "mardi", "mercredi", "jeudi", "vendredi",
                                                  "samedi").get(
        ortho=ortho)
    result['jourOuvert'] = [query.lundi.jourOnOff, query.mardi.jourOnOff, query.mercredi.jourOnOff,
                            query.jeudi.jourOnOff, query.vendredi.jourOnOff, query.samedi.jourOnOff]
    result['nb_semaineOuverte_rdv'] = query.nb_semaineOuverte_rdv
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
