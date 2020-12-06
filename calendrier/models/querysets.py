from datetime import datetime
from typing import Dict, Any

from pytz import timezone

from Ortho_panel.models.absence import Absence
from Ortho_panel.models.parametre_ortho import ParametreOrtho
from Ortho_panel.models.rendez_vous import Rendez_vous
from calendrier.utils import date_with_timezone
from users.models.user import User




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
    liste_absence = Absence.objects.liste_daily_absences(ortho=ortho, annee=annee, mois=mois,
                                         jour=jour)
    liste_rendezVous = Rendez_vous.objects.liste_daily_rdv(ortho=ortho, annee=annee, mois=mois,
                                       jour=jour)
    liste_event = liste_absence.union(liste_rendezVous).order_by("debut")
    return liste_event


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
        query = ParametreOrtho.objects.select_related("mercredi").get(
            ortho=ortho)
        result['horaire'] = query.mercredi
    elif date.weekday() == 3:
        query = ParametreOrtho.objects.select_related("jeudi").get(ortho=ortho)
        result['horaire'] = query.jeudi
    elif date.weekday() == 4:
        query = ParametreOrtho.objects.select_related("vendredi").get(
            ortho=ortho)
        result['horaire'] = query.vendredi
    elif date.weekday() == 5:
        query = ParametreOrtho.objects.select_related("samedi").get(ortho=ortho)
        result['horaire'] = query.samedi
    result['nb_semaineOuverte_rdv'] = query.nb_semaine_ouverte
    return result


