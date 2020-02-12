from Ortho_panel.models import Absence
from .utils import (seconds_to_datetime, timedelta_to_minutes, time_to_string, time_to_seconds, seconds_to_string,
    time_to_datetime)
from datetime import timedelta, datetime
from pytz import timezone


def check_overlap_event(*,
                   liste_event, 
                   annee: int,
                   mois: int,
                   jour: int,
                   heure: datetime,
                   patient_rdv_duration:int
                   ) -> bool:
    for event in liste_event:
        # met les heures des absences au timezone de France et enlève l'offset de 1h
        event.debut = event.debut.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        event.fin = event.fin.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        if event.debut - timedelta(minutes=patient_rdv_duration) < heure < event.fin:
            heure = event.fin
            return heure, True
    return heure, False
    