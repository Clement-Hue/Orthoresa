from .event import Event
from ..user import Doctor


class Absence(Event):
    def __init__(self, reason, doctor: Doctor, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.reason = reason
        self.doctor = doctor
