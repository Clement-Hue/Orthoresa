from __future__ import annotations

from smtplib import SMTPException, SMTPServerDisconnected

from app.core.globals import db
from app.core.unit_of_work import uow
from app.modules.mail.models import Mail
from app.modules.user.models import User
from app.tasks.celery import app as celery
from app.core.email.service import mail_service

def send(to: str, template: str, data: dict = None):
    """
    Send a mail MIME multipart to the mail address pass as parameter with a specific jinja2 template
    which need a html_body and subject block.
    The mail is sent by a worker and retry if there is an error during the
    sending

    :param to: Mail of the recipient
    :param template: template's name or jinja2 template's object
    :param data: data to populate the template
    """
    _send_mail_task.delay(to=to, template=template, data=data)


def send_and_save(from_user: User, to_user: User, template: str, data: dict = None):
    """
    Send a mail MIME multipart to the mail address pass as parameter with a specific jinja2 template
    which need a html_body and subject block.
    The mail is sent by a worker and retry if there is an error during the
    sending
    Afterwards the mail is saved in database

    :param from_user: The user who's sending the mail
    :param to_user: The user who will receive the mail
    :param template: Template's name or jinja2 template's object
    :param data: Data to populate the template
    """
    _send_mail_and_save_task.delay(to=to_user.email, template=template, data=data,
                                   from_user_id=from_user.id, to_user_id=to_user.id)

@celery.task(autoretry_for=(SMTPException,))
def _send_mail_task(to: str, template: str, data: dict):
    mail_service.send(to, template, data)


@celery.task(autoretry_for=(SMTPException,))
def _send_mail_and_save_task(to: str,template: str, data:dict=None, from_user_id: int = None,
                             to_user_id: int = None ):
    subject, html = mail_service.send(to, template=template, data=data)
    with db.session_ctx():
        mail = Mail(subject=subject, message=html,
                    sender=uow.user.get_by_pk(from_user_id),
                    receiver=uow.user.get_by_pk(to_user_id))
        uow.add(mail)
        uow.commit()

