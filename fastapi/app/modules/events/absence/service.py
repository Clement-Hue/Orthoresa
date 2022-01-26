from __future__ import annotations

from datetime import datetime, timedelta

from app.core.unit_of_work import uow
from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.modules.user.doctor.models import Doctor


def create_absence(doctor: Doctor, start: datetime, end: datetime, reason: str):
    abs = Absence(period=Period(start=start, end=end),
                  reason=reason, doctor=doctor)
    uow.add(abs)
    return abs


def change_absence(absence: Absence, start: datetime, end: datetime, reason: str):
    absence.period = Period(start=start, end=end)
    absence.reason = reason


def delete_absence(absence: Absence):
    uow.delete(absence)


def renew_absence(absence: Absence, times: int):
    doctor = absence.doctor
    abs_list = []
    for i in range(1, times + 1):
        renew_abs = Absence(
            period=absence.period.add(time=timedelta(weeks=i)),
            reason=absence.reason, doctor=doctor
        )
        doctor.absences.append(renew_abs)
        abs_list.append(renew_abs)
    uow.flush()
    return abs_list
