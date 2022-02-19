from abc import ABC
from copy import copy
from dataclasses import dataclass
from datetime import datetime, timedelta

from sqlalchemy.ext.hybrid import hybrid_property

from app.core import event_bus
from app.modules.events.events import PeriodChanged
from app.modules.user.doctor.models import Doctor


@dataclass(frozen=True)
class Period:
    start: datetime
    end: datetime

    def add(self, time: timedelta):
        """
        Add time to start and end of the period

        :param time: The time to add
        """
        return Period(start=self.start + time, end=self.end + time)

    def __composite_values__(self):
        return self.start, self.end


class Event(ABC):
    def __init__(self, period: Period=None, doctor: Doctor = None):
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

    def renew(self, times: int):
        renewed_event_list = []
        for i in range(1, times + 1):
            renewed_event = copy(self)
            renewed_event.period = self.period.add(time=timedelta(weeks=i))
            self.doctor.absences.append(renewed_event)
            renewed_event_list.append(renewed_event)
        return renewed_event_list
