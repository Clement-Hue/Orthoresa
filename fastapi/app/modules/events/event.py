from abc import ABC
from datetime import datetime

class Period:
    def __init__(self, start: datetime, end: datetime):
        self.start = start
        self.end = end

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