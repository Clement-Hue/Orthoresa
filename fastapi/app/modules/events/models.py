from abc import ABC
from dataclasses import dataclass
from datetime import datetime, timedelta

from sqlalchemy.ext.hybrid import hybrid_property

from app.core import event_bus
from app.modules.events.events import PeriodChanged
from app.modules.user.doctor.models import Doctor
from app.persistences.sqla import db


@dataclass(frozen=True)
class Period:
    start: datetime
    end: datetime

    def add(self, time: timedelta):
        return Period(start=self.start + time, end=self.end + time)

    def __composite_values__(self):
        return self.start, self.end


class Event(ABC):
    def __init__(self, period: Period, doctor: Doctor = None):
        self.doctor = doctor
        self.period = period

    @hybrid_property
    def period(self):
        return self._period

    @period.setter
    def period(self, period):
        if self.period != period:
            event_bus.emit(PeriodChanged(event=self, period=period))
        self._period = period
