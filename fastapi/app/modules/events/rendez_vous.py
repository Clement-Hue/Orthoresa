from .models import Event
from ..user import Patient, Doctor
from ..user.models import UserType


class RendezVous(Event):
    def __init__(self, take_by: UserType, patient: Patient, doctor: Doctor= None,
                 confirm = False, comment = '', *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.comment = comment
        self.confirm = confirm
        self.take_by = take_by
        self.patient = patient
        self.doctor = doctor