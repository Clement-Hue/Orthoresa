from dataclasses import dataclass
from datetime import timedelta
from typing import Optional

from app.modules.user import User, Doctor, Patient


@dataclass
class ActivatePatient:
    patient: User


@dataclass
class RegisterPatient:
    firstname: str
    lastname: str
    email: str
    password: str
    phone_number: str
    doctor: Doctor

@dataclass
class CreatePatient:
    firstname: str
    lastname: str
    email: str
    phone_number: str
    doctor: Doctor


@dataclass
class ChangePatientInfo:
    patient: Patient
    firstname: Optional[str] = None
    lastname: Optional[str] = None
    email: Optional[str] = None
    phone_number: Optional[str] = None
    rdv_duration: Optional[timedelta] = None
    pseudo: Optional[str] = None
