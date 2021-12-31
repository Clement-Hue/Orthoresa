from abc import ABC
from dataclasses import dataclass
from datetime import datetime, timedelta

from app.core.events import EventBusMixin
from app.modules.events.events import PeriodChanged


@dataclass(frozen=True)
class Period:
    start: datetime
    end: datetime

    def add(self, time: timedelta):
        return Period(start=self.start + time, end=self.end+time)

    def __composite_values__(self):
        return self.start, self.end

class Event(ABC, EventBusMixin):
    def __init__(self, period: Period):
        super().__init__()
        self.period = period

    @property
    def period(self):
        return self._period

    @period.setter
    def period(self, period: Period):
        if self.period != period:
            self.event_bus.emit(PeriodChanged(period=period))
        self._period = period