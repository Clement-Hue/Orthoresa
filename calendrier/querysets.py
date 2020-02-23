from Ortho_panel.models import Absence, Rendez_vous, HoraireJour
from django.db.models import Q
from users.models import User
from .utils import date_with_timezone
from datetime import datetime
from pytz import timezone

def liste_daily_absences(*,ortho: User,annee:int,mois:int,jour:int ) -> Absence: 
    """
    Liste des absences d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des absences
    """
    date_borne_inf = date_with_timezone(annee=annee,mois=mois,jour=jour)
    date_borne_sup = date_with_timezone(annee=annee,mois=mois,jour=jour+1)
    liste_absence = Absence.objects.filter(
        Q(ortho=ortho),
        Q(debut__gt=date_borne_inf,debut__lt=date_borne_sup) 
        | Q(fin__gt=date_borne_inf,fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf,fin__gt=date_borne_sup)).values("debut","fin")
    return liste_absence 


def liste_daily_rendezVous(*,ortho: User,annee:int,mois:int,jour:int ) -> Rendez_vous: 
    """
    Liste des rendez-vous d'une ortho d'après un jour donnée
    :param ortho: ortho 
    :param annee: annee du jour
    :param mois: mois du jour
    :param jour: jour 
    :return: liste des rendez-vous
    """
    date_borne_inf = date_with_timezone(annee=annee,mois=mois,jour=jour)
    date_borne_sup = date_with_timezone(annee=annee,mois=mois,jour=jour+1)
    liste_rendez_vous = Rendez_vous.objects.filter(
        Q(patient__Patient__ortho=ortho),
        Q(debut__gt=date_borne_inf,debut__lt=date_borne_sup) 
        | Q(fin__gt=date_borne_inf,fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf,fin__gt=date_borne_sup)).values("debut","fin")
    return liste_rendez_vous 



def liste_events(*,ortho: User,annee:int,mois:int,jour:int):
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
    liste_absence = liste_daily_absences(ortho=ortho,annee=annee,mois=mois,jour=jour)
    liste_rendezVous = liste_daily_rendezVous(ortho=ortho,annee=annee,mois=mois,jour=jour)
    liste_event = liste_absence.union(liste_rendezVous).order_by("debut")
    return liste_event


def get_patient_rdv(*,
                    patient:User,
                    ) -> Rendez_vous:
    """
    Liste des rendez-vous que le patient aura prochainement
    :param patient: patient
    :return: liste des futurs rendez-vous du patient
    """
    liste_rendezVous = Rendez_vous.objects.filter(patient=patient,debut__gte=datetime.now(tz=timezone('Europe/Paris'))).order_by("debut")
    return liste_rendezVous


def get_horaireJour(*,
                    ortho: User
                    jour: int,
                    mois: int,
                    annee: int
                    ) -> HoraireJour:
    date = date_with_timezone(annee,mois,jour)    
    if date.weekday == 0:
        return ortho.param.lundi    
    elif date.weekday == 1:
        return ortho.param.mardi    
    elif date.weekday == 2:
        return ortho.param.mercredi    
    elif date.weekday == 3:
        return ortho.param.jeudi    
    elif date.weekday == 4:
        return ortho.param.vendredi    
    elif date.weekday == 5:
        return ortho.param.samedi    



