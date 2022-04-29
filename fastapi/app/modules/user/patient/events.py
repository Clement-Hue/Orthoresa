from __future__ import annotations
from typing import TYPE_CHECKING
from app.core.event_bus import event

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor
    from app.modules.user.patient.models import Patient


@event
class PatientActivated:
    patient: Patient


@event
class PatientCreated:
    patient: Patient
    doctor: Doctor
    password: str


@event
class PatientRegistered:
    patient: Patient
    doctor: Doctor
