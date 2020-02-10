from Ortho_panel.models import Absence
from django.db.models import Q
from users.models import User
from datetime import datetime

def liste_daily_absences(ortho: User,date_borne_inf: datetime, date_borne_sup: datetime) -> Absence: 
    liste_absence = Absence.objects.filter(
        Q(ortho=ortho),
        Q(debut__gt=date_borne_inf,debut__lt=date_borne_sup) 
        | Q(fin__gt=date_borne_inf,fin__lt=date_borne_sup)
        | Q(debut__lt=date_borne_inf,fin__gt=date_borne_sup))
    return liste_absence 