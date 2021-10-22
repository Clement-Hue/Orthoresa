from smtplib import SMTPException

from celery import shared_task

from Ortho_panel.modules.auth.emails import PasswordResetEmail
from users.models import User


@shared_task(autoretry_for=(SMTPException, User.DoesNotExist,))
def send_forget_password_email(user_id):
    user = User.objects.get(id=user_id)
    context = {"user": user}
    PasswordResetEmail(context=context).send(to=[user.email])