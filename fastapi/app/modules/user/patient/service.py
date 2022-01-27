from datetime import datetime, timedelta

from app.core import event_bus
from app.core.unit_of_work import uow
from app.modules.user import password_service
from app.modules.user.patient.events import PatientCreated
from app.modules.user.patient.models import Patient, Doctor, Details


def activate_patient(patient: Patient):
    patient.activate()


def register_patient(doctor: Doctor, firstname: str, lastname: str, phone_number: str,
                     password: str, email: str):
    patient = Patient(firstname=firstname, lastname=lastname, email=email,
                      phone_number=phone_number, subscription_date=datetime.now())
    patient.details = Details(rdv_duration=timedelta(minutes=30), doctor=doctor,
                              pseudo=f"{patient.firstname} {patient.lastname}")
    patient.set_password(password)
    uow.add(patient)
    return patient


def create_patient(doctor: Doctor, firstname: str, lastname: str, email: str, phone_number: str):
    patient = Patient(firstname=firstname, lastname=lastname, email=email,
                      phone_number=phone_number, subscription_date=datetime.now())
    patient.details = Details(rdv_duration=timedelta(minutes=30), doctor=doctor,
                              pseudo=f"{patient.firstname} {patient.lastname}")
    password = password_service.generate_password()
    patient.set_password(password)
    uow.add(patient)
    event_bus.emit(PatientCreated(patient_id=patient.id, doctor_id=doctor.id, password=password))
    return patient


def change_patient_info(patient: Patient, firstname: str, lastname: str, email: str, phone_number: str,
                        rdv_duration: timedelta,
                        pseudo: str):
    patient.firstname = firstname
    patient.lastname = lastname
    patient.email = email
    patient.phone_number = phone_number
    patient.details.rdv_duration = rdv_duration
    patient.details.pseudo = pseudo
