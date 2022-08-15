from __future__ import annotations

from datetime import datetime

from app.core.unit_of_work import uow
from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.modules.user.doctor.models import Doctor


def create_absence(doctor: Doctor, start: datetime, end: datetime, reason: str):
    abs = Absence(period=Period(start=start, end=end), doctor=doctor,
                  reason=reason)
    uow.add(abs)
    return abs


def change_absence(absence: Absence, start: datetime, end: datetime, reason: str):
    absence.period = Period(start=start, end=end)
    absence.reason = reason


def delete_absence(absence: Absence):
    uow.delete(absence)


def renew_absence(absence: Absence, times: int):
    list_abs = absence.renew(times)
    uow.add_all(list_abs)
    return list_abs
