from datetime import timedelta

from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.models import Rendez_vous
from Ortho_panel.utils import generate_password
from users.models import User, Patient
from users.services.tasks import send_activation_email, send_createPatient_email
from users.services.user_service import create_patient


def active_patient(*,
                   ortho: User,
                   patient: User,
                   ) -> User:
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active")
    patient.is_active = True
    patient.save()
    send_activation_email.delay(patient_id=patient.id, ortho_id=ortho.id)
    return patient


def supprime_patient(*,
                     patient: User
                     ) -> User:
    patient.delete()
    return


@transaction.atomic
def add_patient(*,
                email: str,
                nom: str,
                prenom: str,
                numero_tel: str,
                ortho: User,
                ) -> User:
    password = generate_password()
    patient = create_patient(self_inscription=False, email=email, nom=nom, prenom=prenom,
                             numero_tel=numero_tel, ortho=ortho, password=password, is_active=True)
    send_createPatient_email.delay(
        patient_id=patient.id, ortho_id=ortho.id, password=password)
    return patient


def update_patient(*,
                   patient: Patient,
                   rdv_duration=None,
                   pseudo=None
                   ) -> Patient:
    durations = [
        timedelta(minutes=15),
        Rendez_vous.DUREE_RDV_DEFAULT,
        timedelta(minutes=45),
        timedelta(minutes=60),
        timedelta(hours=1, minutes=15),
        timedelta(hours=1, minutes=30),
        timedelta(hours=1, minutes=45),
        timedelta(hours=2)
    ]
    if pseudo is not None:
        patient.pseudo = pseudo
    if rdv_duration is not None:
        if rdv_duration not in durations:
            raise ValidationError({"rdv_duration": "Durée invalide"})
        patient.rdv_duration = rdv_duration
    patient.save()
    return patient
