from datetime import datetime, timedelta


from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.shared.services import renew_event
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

@renew_event
def renew_abs(event: Absence, time):
    return add_abs(
            debut=event.debut + timedelta(weeks=time + 1),
            fin=event.fin + timedelta(weeks=time + 1),
            raison=event.raison, ortho=event.ortho)
