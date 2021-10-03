from rest_framework.exceptions import ValidationError
from users.tasks import send_activation_email
from users.models import User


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
