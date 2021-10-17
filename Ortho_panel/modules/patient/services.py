from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db import transaction
from rest_framework.exceptions import ValidationError

from .serializers import PatientSerializer
from ..user.services import create_user
from .tasks import send_activation_email, send_create_patient_email
from users.models import User, PatientDetails
from ...shared.utils import generate_password


NEW_PATIENT = "NEW_PATIENT"

@transaction.atomic()
def _create_patient(nom: str, prenom: str, email: str, numero_tel: str, password:str,
                    ortho: User, is_active, details=None) -> User:
    details = details if details else {}
    patient = create_user(prenom=prenom, nom=nom, email=email, numero_tel=numero_tel,
                          is_active=is_active, is_ortho=False, password=password)
    pseudo = details.pop("pseudo", f"{patient.prenom} {patient.nom}")
    patient_details = PatientDetails(patient=patient, ortho=ortho,
                                     pseudo=pseudo, **details)
    patient_details.full_clean()
    patient_details.save(force_insert=True)
    return patient

def active_patient( ortho: User, patient: User ) -> User:
    if patient.is_active is True:
        raise ValidationError("Le patient est déjà active", code="already-activated")
    patient.is_active = True
    patient.save()
    send_activation_email.delay(patient_id=patient.id, ortho_id=ortho.id)
    return patient

def add_patient(ortho: User, prenom: str, nom:str , email: str,
                numero_tel: str, details) -> User:
    password = generate_password()
    patient = _create_patient(nom=nom, prenom=prenom, email=email, numero_tel=numero_tel,
                              password=password, ortho=ortho, is_active=True, details=details)
    send_create_patient_email.delay(
        patient_id=patient.id, ortho_id=ortho.id, password=password)
    return patient

def register_patient(ortho:User, prenom: str, nom:str, email: str, numero_tel:str,
                     password: str):
    patient = _create_patient(email=email, password=password, numero_tel=numero_tel,
                                    nom=nom, ortho=ortho, prenom=prenom, is_active=False, )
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
                   numero_tel: str, details) -> User:
    patient.prenom = prenom
    patient.nom = nom
    patient.numero_tel = numero_tel
    patient.email = email
    patient.full_clean()
    patient.save()
    patient.details.rdv_duration = details.get('rdv_duration', patient.details.rdv_duration)
    pseudo = details.get("pseudo", patient.details.pseudo)
    patient.details.pseudo = pseudo or f"{prenom} {nom}"
    patient.details.full_clean()
    patient.details.save()
