from dataclasses import dataclass
from datetime import timedelta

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
    firstname: str = None
    lastname: str = None
    email: str = None
    phone_number: str = None
    rdv_duration: timedelta = None
    pseudo: str = None
