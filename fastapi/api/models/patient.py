from api.models import User
from api.models.doctor import Doctor


class Patient(User):
    def __init__(self, rdv=None, details=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = details


class Details():
    def __init__(self, rdv_duration, pseudo, patient: Patient, doctor: Doctor):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.doctor = doctor