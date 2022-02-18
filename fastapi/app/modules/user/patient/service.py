from datetime import timedelta

from app.core import event_bus
from app.core.unit_of_work import uow
from app.modules.user import password_service
from app.modules.user.patient.events import PatientCreated, PatientRegistered
from app.modules.user.patient.models import Patient, Doctor


def activate_patient(patient: Patient):
    patient.activate()


def register_patient(doctor: Doctor, firstname: str, lastname: str, phone_number: str,
                     password: str, email: str):
    patient = Patient.create(firstname=firstname, lastname=lastname, email=email,
                             phone_number=phone_number, doctor=doctor)
    patient.set_password(password)
    uow.add(patient)
    event_bus.emit(PatientRegistered(patient=patient, doctor=doctor))
    return patient


def create_patient(doctor: Doctor, firstname: str, lastname: str, email: str, phone_number: str):
    patient = Patient.create(firstname=firstname, lastname=lastname, email=email,
                             phone_number=phone_number, doctor=doctor)
    patient.is_active = True
    password = password_service.generate_password()
    patient.set_password(password)
    uow.add(patient)
    event_bus.emit(PatientCreated(patient=patient, doctor=doctor, password=password))
    return patient


def change_patient_info(patient: Patient, firstname: str, lastname: str, email: str, phone_number: str,
                        rdv_duration: timedelta, pseudo: str):
    patient.firstname = firstname
    patient.lastname = lastname
    patient.email = email
    patient.phone_number = phone_number
    patient.details.rdv_duration = rdv_duration
    patient.details.pseudo = pseudo
