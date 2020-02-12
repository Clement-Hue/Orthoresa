from Ortho_panel.models import Absence, Rendez_vous
from django.db.models import Q
from users.models import User
from .utils import date_with_timezone

def liste_daily_absences(*,ortho: User,annee:int,mois:int,jour:int ) -> Absence: 
    date_borne_inf = date_with_timezone(annee=annee,mois=mois,jour=jour)
    date_borne_sup = date_with_timezone(annee=annee,mois=mois,jour=jour+1)
    liste_absence = Absence.objects.filter(
        Q(ortho=ortho),
        Q(debut__gt=date_borne_inf,debut__lt=date_borne_sup) 
        | Q(fin__gt=date_borne_inf,fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf,fin__gt=date_borne_sup)).values("debut","fin")
    return liste_absence 


def liste_daily_rendezVous(*,ortho: User,annee:int,mois:int,jour:int ) -> Rendez_vous: 
    date_borne_inf = date_with_timezone(annee=annee,mois=mois,jour=jour)
    date_borne_sup = date_with_timezone(annee=annee,mois=mois,jour=jour+1)
    liste_rendez_vous = Rendez_vous.objects.filter(
        Q(patient__Patient__ortho=ortho),
        Q(debut__gt=date_borne_inf,debut__lt=date_borne_sup) 
        | Q(fin__gt=date_borne_inf,fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf,fin__gt=date_borne_sup)).values("debut","fin")
    return liste_rendez_vous 

def liste_events(*,ortho: User,annee:int,mois:int,jour:int):
    liste_absence = liste_daily_absences(ortho=ortho,annee=annee,mois=mois,jour=jour)
    liste_rendezVous = liste_daily_rendezVous(ortho=ortho,annee=annee,mois=mois,jour=jour)
    liste_event = liste_absence.union(liste_rendezVous).order_by("debut")
    return liste_event