from __future__ import annotations

from datetime import timedelta
from typing import List, TYPE_CHECKING

from app.core import event_bus
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient.events import PatientActivated

if TYPE_CHECKING:
    from app.modules.events.rendez_vous.models import RendezVous


class Patient(User):
    def __init__(self, details: Details = None, rdv: List[RendezVous] = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = details

    def activate(self):
        super().activate()
        event_bus.emit(PatientActivated(patient_id=self.id))

    def own_rendez_vous(self, rdv: RendezVous):
        return rdv.patient == self


class Details:
    def __init__(self, rdv_duration: timedelta, pseudo: str, doctor: Doctor, patient: Patient = None):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.doctor = doctor
