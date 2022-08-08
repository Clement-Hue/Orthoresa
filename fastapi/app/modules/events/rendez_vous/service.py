from datetime import datetime, timedelta, timezone

from app.core import event_bus
from app.core.exceptions import TooLateCancellation
from app.core.unit_of_work import uow
from app.modules.events.models import Period
from app.modules.events.rendez_vous.events import ConfirmedRdvChanged, RdvDeleted, RdvTaken, RdvCancelled
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient


def create_rdv(patient: Patient, doctor: Doctor, start: datetime, end: datetime, comment: str,
               confirm: bool):
    """
    Create a rendez-vous for a specific patient of a doctor
    """
    rdv = RendezVous(period=Period(start=start, end=end), doctor=doctor,
                     comment=comment, patient=patient, confirm=confirm, take_by=UserType.Doctor)
    uow.add(rdv)
    return rdv


def update_rdv(rdv: RendezVous, start: datetime, end: datetime, comment: str,
               confirm: bool, reason: str):
    if rdv.confirm and rdv.period.start != start:
        event_bus.emit(ConfirmedRdvChanged(rdv=rdv, reason=reason,
                                           new_start=start,
                                           old_start=rdv.period.start))
    rdv.period = Period(start=start, end=end)
    rdv.comment = comment
    rdv.confirm = confirm


def delete_rdv(rdv: RendezVous, reason: str):
    """
    A doctor delete a rendez-vous
    """
    uow.delete(rdv)
    event_bus.emit(RdvDeleted(doctor=rdv.doctor, patient=rdv.patient, reason=reason, rdv=rdv))


def take_rdv(patient: Patient, doctor: Doctor, start: datetime):
    """
    Demand of rendez-vous by a patient
    """
    rdv = RendezVous(period=Period(start=start, end=start + patient.get_doctor_details(doctor).rdv_duration),
                     confirm=False, patient=patient, comment="", take_by=UserType.Patient,
                     doctor=doctor)
    uow.add(rdv)
    event_bus.emit(RdvTaken(rdv=rdv, doctor=doctor))
    return rdv


def cancel_rdv(rdv: RendezVous, reason: str):
    """
    A patient cancel a rendez-vous
    """
    if rdv.confirm is True and (datetime.now(tz=timezone.utc) + timedelta(days=2)) > rdv.period.start:
        raise TooLateCancellation()
    uow.delete(rdv)
    event_bus.emit(RdvCancelled(patient=rdv.patient, doctor=rdv.doctor, rdv=rdv, reason=reason))


def renew_rdv(rdv: RendezVous, times: int):
    rdv_list = rdv.renew(times)
    uow.add(rdv_list)
    return rdv_list
