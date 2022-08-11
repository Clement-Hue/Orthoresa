from __future__ import annotations
from typing import TYPE_CHECKING
from dataclasses import dataclass

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor
    from app.modules.user.patient.models import Patient


@dataclass
class PatientActivated:
    patient: Patient


@dataclass
class PatientCreated:
    patient: Patient
    doctor: Doctor
    password: str


@dataclass
class PatientRegistered:
    patient: Patient
    doctor: Doctor
