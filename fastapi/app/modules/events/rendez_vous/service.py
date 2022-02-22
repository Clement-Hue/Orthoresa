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
from zoneinfo import ZoneInfo


def create_rdv(patient: Patient, start: datetime, end: datetime, comment: str,
               confirm: bool):
    """
    Create a rendez-vous for a specific patient of a doctor
    """
    rdv = RendezVous(period=Period(start=start, end=end), doctor=patient.details.doctor,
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


def take_rdv(patient: Patient, start: datetime):
    """
    Demand of rendez-vous by a patient
    """
    rdv = RendezVous(period=Period(start=start, end=start + patient.details.rdv_duration),
                     confirm=False, patient=patient, comment="", take_by=UserType.Patient,
                     doctor=patient.details.doctor)
    uow.add(rdv)
    event_bus.emit(RdvTaken(rdv=rdv, doctor=patient.details.doctor))
    return rdv


def cancel_rdv(rdv: RendezVous, reason: str):
    """
    A patient cancel a rendez-vous
    """
    if rdv.confirm is True and (datetime.now(tz=timezone.utc) + timedelta(days=2)) > rdv.period.start:
        raise TooLateCancellation()
    uow.delete(rdv)
    event_bus.emit(RdvCancelled(patient=rdv.patient, doctor=rdv.doctor,
                                rdv=rdv, reason=reason))


def get_schedules(patient: Patient, doctor: Doctor):
    list_schedule = []
    tz = ZoneInfo("Europe/Paris")
    today = datetime.now(tz=tz)
    date = today
    while date < today + timedelta(weeks=doctor.setting.nb_open_week):
        day_setting = doctor.setting.days.get_day_setting(date)
        if day_setting is not None and day_setting.activate is True:
            date = day_setting.start_date(date)
            while date <= day_setting.end_date(date) - patient.details.rdv_duration:
                for event in sorted(doctor.events, key=lambda e: e.period.start):
                    if event.period.start - patient.details.rdv_duration < date < event.period.end:
                        date = event.period.end.astimezone(tz=tz)
                if not day_setting.start_break_date(date) - patient.details.rdv_duration < date < day_setting.end_break_date(date) \
                        and date > today + timedelta(days=1):
                    list_schedule.append(date.astimezone(tz=timezone.utc))
                date += timedelta(minutes=30)
                if day_setting.start_break_date(date) - patient.details.rdv_duration < date < day_setting.end_break_date(date):
                    date = day_setting.end_break_date(date)
        date += timedelta(days=1)
    return list_schedule
