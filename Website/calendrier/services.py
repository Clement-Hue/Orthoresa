from Ortho_panel.models import Absence
from .utils import seconds_to_datetime, seconds_to_time
from datetime import timedelta
from pytz import timezone


def check_absences(*,
                   liste_absence: Absence,
                   annee: int,
                   mois: int,
                   jour: int,
                   heure: int
                   ) -> bool:
    heure = seconds_to_datetime(heure,annee,mois,jour)
    for absence in liste_absence:
        absence.debut = absence.debut.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        absence.fin = absence.fin.astimezone(timezone("Europe/Paris")).replace(tzinfo=timezone('Europe/Paris'))
        # à remplacer avec le temps de rdv du patient au lieu de 30 min
        if absence.debut - timedelta(minutes=30) < heure < absence.fin:
            print("debut",absence.debut)
            print("fin",absence.fin)
            print(heure)
            return True
    return False
    