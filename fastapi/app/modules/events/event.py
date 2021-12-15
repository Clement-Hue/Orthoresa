from abc import ABC
from dataclasses import dataclass
from datetime import datetime

@dataclass(frozen=True)
class Period:
    start: datetime
    end: datetime

    def __composite_values__(self):
        return self.start, self.end

class Event(ABC):
    def __init__(self, period: Period):
        self.period = period

    @property
    def period(self):
        return self._period

    @period.setter
    def period(self, period: Period):
        self._period = period