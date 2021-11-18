from datetime import timedelta

from app.modules.user.models import User
from app.modules.user.doctor.models import Doctor


class Patient(User):
    def __init__(self, details=None, rdv=None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = details


class Details():
    def __init__(self, rdv_duration: timedelta, pseudo: str, patient: Patient, doctor: Doctor):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.doctor = doctor