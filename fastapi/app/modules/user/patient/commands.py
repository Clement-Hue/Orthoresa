from dataclasses import dataclass

from app.modules.user import User, Doctor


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
