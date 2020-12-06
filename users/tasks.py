from smtplib import SMTPException

from celery import shared_task

from users.models.user import User
from users.services.emails import (ActivationEmail, CreatePatientEmail,
                                   PasswordResetEmail)


@shared_task(autoretry_for=(SMTPException, User.DoesNotExist,))
def send_activation_email(patient_id, ortho_id):
    patient = User.objects.get(id=patient_id)
    ortho = User.objects.get(id=ortho_id)
    context = {
        "patient": patient,
        "ortho": ortho
    }
    ActivationEmail(context=context).send(to=[patient.email])


@shared_task(autoretry_for=(SMTPException, User.DoesNotExist,))
def send_create_patient_email(patient_id, ortho_id, password):
    patient = User.objects.get(id=patient_id)
    ortho = User.objects.get(id=ortho_id)
    context = {
        "ortho": ortho,
        "patient": patient,
        "password": password
    }
    CreatePatientEmail(context=context).send(to=[patient.email])


@shared_task(autoretry_for=(SMTPException, User.DoesNotExist,))
def send_reset_password_email(user_id):
    user = User.objects.get(id=user_id)
    context = {"user": user}
    PasswordResetEmail(context=context).send(to=[user.email])
