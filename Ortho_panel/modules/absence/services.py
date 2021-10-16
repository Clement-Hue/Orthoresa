from datetime import datetime

from Ortho_panel.modules.absence.models import Absence
from users.models import User


def add_abs(debut: datetime, fin: datetime, raison: str, ortho: User):
    abs = Absence(debut=debut, fin=fin, raison=raison, ortho=ortho)
    abs.full_clean()
    abs.save()
    return abs


def update_abs(abs: Absence, debut: datetime, fin: datetime, raison: str, **kwargs):
    abs.debut = debut
    abs.fin = fin
    abs.raison = raison
    abs.full_clean()
    abs.save()

