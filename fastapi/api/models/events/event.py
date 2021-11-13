from abc import ABC
from datetime import datetime


class Event(ABC):
    def __init__(self, start: datetime, end: datetime):
        self.start = start
        self.end = end
