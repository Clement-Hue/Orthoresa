from app.modules.events.models import Event
from app.modules.user import Doctor


class Absence(Event):
    def __init__(self, reason, doctor: Doctor = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.reason = reason
        self.doctor = doctor
