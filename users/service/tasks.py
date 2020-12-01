from smtplib import SMTPException

from celery import shared_task

from users.service.email_service import (ActivationEmail, CreatePatientEmail, PasswordResetEmail)
from users.model.user import User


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
def send_createPatient_email(patient_id, ortho_id, password):
    patient = User.objects.get(id=patient_id)
    ortho = User.objects.get(id=ortho_id)
    context = {
        "ortho": ortho,
        "patient": patient,
        "password": password
    }
    CreatePatientEmail(context=context).send(to=[patient.email])


@shared_task(autoretry_for=(SMTPException, User.DoesNotExist,))
def send_resetPassword_email(user_id):
    user = User.objects.get(id=user_id)
    context = {"user": user}
    PasswordResetEmail(context=context).send(to=[user.email])
