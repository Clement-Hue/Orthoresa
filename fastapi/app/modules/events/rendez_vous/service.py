from datetime import datetime

from app.core import event_bus
from app.core.unit_of_work import uow
from app.modules.events.models import Period
from app.modules.events.rendez_vous.events import StartConfirmedRdvChanged, ConfirmedRdvDeleted, RdvTaken
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient


def create_rdv(patient:Patient, start: datetime, end: datetime, comment: str,
               confirm: bool):
    rdv = RendezVous(period=Period(start=start, end=end), doctor=patient.details.doctor,
                  comment=comment, patient=patient, confirm=confirm, take_by=UserType.Doctor)
    uow.add(rdv)
    return rdv


def update_rdv(rdv: RendezVous, start: datetime, end: datetime, comment: str,
               confirm: bool, reason: str):
    if rdv.confirm and rdv.period.start != start:
        event_bus.emit(StartConfirmedRdvChanged(rdv=rdv, reason=reason,
                                                new_start=start,
                                                old_start=rdv.period.start))
    rdv.period = Period(start=start, end=end)
    rdv.comment = comment
    rdv.confirm = confirm


def delete_rdv(rdv: RendezVous, reason: str):
    uow.delete(rdv)
    if rdv.confirm:
        event_bus.emit(ConfirmedRdvDeleted(doctor=rdv.doctor, patient=rdv.patient, reason=reason, start=rdv.period.start))


def take_rdv(patient: Patient, start: datetime):
    rdv = RendezVous(period=Period(start=start, end=start+patient.details.rdv_duration),
                     confirm=False, patient=patient,comment="", take_by=UserType.Patient,
                     doctor=patient.details.doctor)
    uow.add(rdv)
    event_bus.emit(RdvTaken(rdv=rdv, doctor=patient.details.doctor))
    return rdv