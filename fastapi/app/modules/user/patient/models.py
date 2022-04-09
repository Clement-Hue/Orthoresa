from __future__ import annotations

from datetime import timedelta, datetime, timezone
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
        event_bus.emit(PatientActivated(patient=self))

    def own_rendez_vous(self, rdv: RendezVous):
        return rdv.patient == self

    @classmethod
    def create(cls, firstname: str, lastname: str, email: str, phone_number: str, doctor:Doctor):
        patient = cls(firstname=firstname, lastname=lastname, email=email,
                          phone_number=phone_number, subscription_date=datetime.now(tz=timezone.utc))
        patient.details = Details(doctor=doctor, pseudo=f"{patient.firstname} {patient.lastname}")
        return patient

    def __str__(self):
        return "Patient"

class Details:
    def __init__(self,  pseudo: str, doctor: Doctor, patient: Patient = None, rdv_duration = timedelta(minutes=30),):
        self.rdv_duration = rdv_duration
        self.pseudo = pseudo
        self.patient = patient
        self.doctor = doctor
