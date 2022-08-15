from __future__ import annotations

from datetime import timedelta, datetime, timezone
from typing import List, TYPE_CHECKING

from fast_sqlalchemy.event_bus import emit
from sqlalchemy.ext.hybrid import hybrid_property

from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient.events import PatientActivated

if TYPE_CHECKING:
    from app.modules.events.rendez_vous.models import RendezVous


class Patient(User):
    def __init__(self, details: List[Details] = None, rdv: List[RendezVous] = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.rdv = [] if rdv is None else rdv
        self.details = [] if details is None else details

    def activate(self):
        super().activate()
        emit(PatientActivated(patient=self))

    def get_doctor_details(self, doctor: Doctor):
        return next((detail for detail in self.details if detail.doctor == doctor), None)

    def own_doctor(self, doctor: Doctor):
        return any(detail for detail in self.details if detail.doctor == doctor)

    def own_rendez_vous(self, rdv: RendezVous):
        return rdv.patient == self

    @classmethod
    def create(cls, firstname: str, lastname: str, email: str, phone_number: str, doctor: Doctor):
        patient = cls(firstname=firstname, lastname=lastname, email=email,
                      phone_number=phone_number, subscription_date=datetime.now(tz=timezone.utc))
        patient.details.append(Details(doctor=doctor, firstname=patient.firstname, lastname=patient.lastname))
        return patient

    def __str__(self):
        return "Patient"


class Details:
    def __init__(self, firstname: str, lastname: str, doctor: Doctor, patient: Patient = None,
                 rdv_duration=timedelta(minutes=30), ):
        self.rdv_duration = rdv_duration
        self.firstname = firstname
        self.lastname = lastname
        self.patient = patient
        self.doctor = doctor

    @hybrid_property
    def firstname(self):
        return self._firstname

    @firstname.setter
    def firstname(self, value: str):
        self._firstname = value.title()

    @hybrid_property
    def lastname(self):
        return self._lastname

    @lastname.setter
    def lastname(self, value: str):
        self._lastname = value.title()
