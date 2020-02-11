from Ortho_panel.models import Absence
from .utils import seconds_to_datetime, timedelta_to_minutes
from datetime import timedelta,datetime
from pytz import timezone


def check_absences(*,
                   liste_absence: Absence,
                   annee: int,
                   mois: int,
                   jour: int,
                   heure: int,
                   patient_rdv_duration:datetime
                   ) -> bool:
    heure = seconds_to_datetime(heure,annee,mois,jour)
    patient_rdv_duration = timedelta_to_minutes(patient_rdv_duration)
    for absence in liste_absence:
        # met les heures des absences au timezone de France et enlève l'offset de 1h
        absence.debut = absence.debut.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        absence.fin = absence.fin.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        if absence.debut - timedelta(minutes=patient_rdv_duration) < heure < absence.fin:
            return True
    return False
    