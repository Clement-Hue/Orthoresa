from app.modules.events import Event
from app.modules.user import UserType, Patient


class RendezVous(Event):
    def __init__(self, take_by: UserType, patient: Patient,
                 confirm = False, comment = '', *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient