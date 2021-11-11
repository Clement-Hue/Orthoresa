from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction

from api.modules.ortho.consumers import NEW_PATIENT
from api.modules.user.models import User
from .models import Patient, PatientDetails
from .serializers import PatientSerializer
from .tasks import send_activation_email, send_create_patient_email
from ..ortho.models import Ortho
from ..user.services import update_user
from ...core.utils import generate_password


@transaction.atomic()
def _create_patient(nom: str, prenom: str, email: str, numero_tel: str,
                    password: str,
                    ortho: User, is_active, details=None) -> Patient:
    details = details if details else {}
    patient = Patient(prenom=prenom, nom=nom, email=email,
                      numero_tel=numero_tel,
                      is_active=is_active)
    patient.details = PatientDetails(ortho=ortho, **details)
    patient.validate_and_set_password(password)
    patient.clean_and_create()
    patient.details.clean_and_create(exclude=["patient"])
    return patient


def activate_patient(ortho: Ortho, patient: Patient) -> Patient:
    patient.activate()
    patient.save()
    send_activation_email.delay(patient_id=patient.id, ortho_id=ortho.id)
    return patient



def add_patient(ortho: Ortho, prenom: str, nom: str, email: str,
                numero_tel: str, details) -> Patient:
    """
    Call when a doctor add a patient themselves
    """
    password = generate_password()
    patient = _create_patient(nom=nom, prenom=prenom, email=email,
                              numero_tel=numero_tel,
                              password=password, ortho=ortho, is_active=True,
                              details=details)
    send_create_patient_email.delay(
        patient_id=patient.id, ortho_id=ortho.id, password=password)
    return patient


def register_patient(ortho: Ortho, prenom: str, nom: str, email: str,
                     numero_tel: str, password: str):
    patient = _create_patient(email=email, password=password,
                              numero_tel=numero_tel,
                              nom=nom, ortho=ortho, prenom=prenom,
                              is_active=False, )
    channel_layer = get_channel_layer()
    async_to_sync(channel_layer.group_send)(
        ortho.group_name, {
            "type": "ortho_notification",
            "event": NEW_PATIENT,
            "patient": PatientSerializer(patient).data
        }
    )


@transaction.atomic
def update_patient(patient: User, prenom: str, nom: str, email: str,
                   numero_tel: str, details):
    update_user(user=patient, prenom=prenom, nom=nom, numero_tel=numero_tel,
                email=email)
    patient.details.rdv_duration = details.get('rdv_duration',
                                               patient.details.rdv_duration)
    patient.details.pseudo = details.get("pseudo", patient.details.pseudo)
    patient.details.clean_and_save()
