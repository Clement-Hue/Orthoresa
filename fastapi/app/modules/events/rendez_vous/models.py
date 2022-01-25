from app.modules.events.models import Event
from app.modules.user.models import UserType
from app.modules.user.patient.models import Patient


class RendezVous(Event):
    def __init__(self, take_by: UserType, patient: Patient,
                 confirm = False, comment = '', *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient