from app.modules.events.models import Event


class Absence(Event):
    def __init__(self, reason, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.reason = reason

    def __copy__(self):
        return Absence(doctor=self.doctor, reason=self.reason)
