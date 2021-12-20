from __future__ import annotations
from datetime import timedelta
from typing import List, TYPE_CHECKING

from app.core.events import emit
from app.modules.user import User, Doctor
from app.modules.user.patient.events import PatientActivated

if TYPE_CHECKING:
    from app.modules.events import RendezVous


class Patient(User):
    def __init__(self, details: Details=None, rdv: List[RendezVous] =None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = details

    def activate(self):
        super().activate()
        emit(PatientActivated(patient=self))


class Details:
    def __init__(self, rdv_duration: timedelta, pseudo: str, patient: Patient, doctor: Doctor):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.doctor = doctor