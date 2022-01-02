from abc import ABC
from dataclasses import dataclass
from datetime import datetime, timedelta

from app.core.events import EventBusMixin
from app.modules.user import Doctor


@dataclass(frozen=True)
class Period:
    start: datetime
    end: datetime

    def add(self, time: timedelta):
        return Period(start=self.start + time, end=self.end+time)

    def __composite_values__(self):
        return self.start, self.end

class Event(ABC, EventBusMixin):
    def __init__(self, period: Period, doctor:Doctor=None):
        super().__init__()
        self.doctor = doctor
        self.period = period
