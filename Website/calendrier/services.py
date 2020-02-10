from Ortho_panel.models import Absence
from .utils import seconds_to_datetime
from datetime import timedelta


def check_absences(*,
                   liste_absence: Absence,
                   annee: int,
                   mois: int,
                   jour: int,
                   heure: int
                   ) -> bool:
    heure = seconds_to_datetime(heure,annee,mois,jour)
    for absence in liste_absence:
        if absence.debut - timedelta(minutes=30) < heure < absence.fin:
            return True
    return False
    