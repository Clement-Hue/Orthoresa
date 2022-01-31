from datetime import datetime

from app.core import event_bus
from app.core.unit_of_work import uow
from app.modules.events.models import Period
from app.modules.events.rendez_vous.events import RdvConfirmed
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient


def create_rdv(patient:Patient, start: datetime, end: datetime, comment: str,
               confirm: bool):
    rdv = RendezVous(period=Period(start=start, end=end), doctor=patient.details.doctor,
                  comment=comment, patient=patient, confirm=confirm, take_by=UserType.Doctor)
    uow.add(rdv)
    if confirm:
        event_bus.emit(RdvConfirmed(rdv=rdv))
    return rdv
