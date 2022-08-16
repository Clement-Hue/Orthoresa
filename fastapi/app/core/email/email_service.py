from __future__ import annotations
from smtplib import SMTPException
from typing import Union, TYPE_CHECKING

from babel.dates import format_datetime
from html2text import html2text
from zoneinfo import ZoneInfo
from datetime import datetime
from jinja2 import Environment, select_autoescape, PackageLoader, Template
from app.tasks.celery import app as celery
from app.core.globals import config, db
from app.core.unit_of_work import uow
from app.core.utils import dynamic_loader
from email.message import EmailMessage

from app.modules.mail.models import Mail
if TYPE_CHECKING:
    from app.modules.user.models import User


def _datetime_format(value: datetime, date_format="dd MMMM yyyy 'à' HH:mm"):
    value = value.astimezone(ZoneInfo("Europe/Paris"))
    return format_datetime(value,format=date_format, locale="fr_FR")


env = Environment(loader=PackageLoader("app.core.email"), autoescape=select_autoescape())
env.filters["datetime"] = _datetime_format

def send(to: str, template: Union[str, Template], data: dict = None):
    """
    Send a mail MIME multipart to the email pass as parameter with a specific jinja2 template
    which need a html_body and subject block.
    The mail is sent by a worker and retry if there is an error during the
    sending

    :param to: email of the recipient
    :param template: template's name or jinja2 template's object
    :param data: data to populate the template
    """
    html, subject = _load_mail_template(data, template)
    _send_mail_task.delay(to=to, subject=subject, html=html)

def send_and_save(from_user: User, to_user: User, template: Union[str, Template], data: dict = None):
    """
    Send a mail MIME multipart to the email pass as parameter with a specific jinja2 template
    which need a html_body and subject block.
    The mail is sent by a worker and retry if there is an error during the
    sending
    Afterwards the mail is saved in database

    :param from_user: the user who's sending the mail
    :param to_user: the user who will receive the mail
    :param template: template's name or jinja2 template's object
    :param data: data to populate the template
    """
    html, subject = _load_mail_template(data, template)
    _send_mail_and_save_task.delay(to=to_user.email, subject=subject, html=html,
                                   from_user_id=from_user.id, to_user_id=to_user.id)


def _load_mail_template(data, template):
    """
    Collect the mail's template and return the html and subject of the mail
    """
    if data is None:
        data = {}
    context_dict = {"protocol": config["global"]["protocol"].get(str), "domain": config["global"]["domain"].get(str),
               "site_name": config["project_name"].get(str)}
    context_dict.update(data)
    template = env.get_template(template)
    context = template.new_context(context_dict)
    html = "".join(template.blocks["html_body"](context))
    subject = "".join(template.blocks["subject"](context))
    subject = " ".join(subject.split())  # remove whitespace and newline
    return html, subject


def _create_email_message(subject, html, to):
    """
    Create a MIME multipart mail message with a text/plain and
    text/html parts

    :param subject: subject of the message
    :param html: the html part of the mail
    :param to: email of the recipient
    :return: MIME multipart mail message
    """
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = config["email"]["default_from_email"].get(str)
    msg["To"] = to
    msg.set_content(html2text(html))
    msg.add_alternative(html, subtype="html")
    return msg


@celery.task(autoretry_for=(SMTPException,))
def _send_mail_task(to: str, subject: str, html: str):
    Backend = dynamic_loader(config["email"]["backend"].get(str))
    with Backend(host=config["email"]["host"].get(str), port=config["email"]["port"].get(str),
                 user=config["email"]["host_user"].get(str),
                 password=config["email"]["host_password"].get(str), tls=config["email"]["tls"].get(bool)) as server:
        msg = _create_email_message(subject=subject, html=html, to=to)
        server.send_mail(message=msg)

@celery.task(autoretry_for=(SMTPException,))
def _send_mail_and_save_task(to: str, subject: str, html: str, from_user_id: int = None, to_user_id: int = None):
    Backend = dynamic_loader(config["email"]["backend"].get(str))
    with Backend(host=config["email"]["host"].get(str), port=config["email"]["port"].get(str),
                 user=config["email"]["host_user"].get(str),
                 password=config["email"]["host_password"].get(str), tls=config["email"]["tls"].get(bool)) as server:
        msg = _create_email_message(subject=subject, html=html, to=to)
        server.send_mail(message=msg)
        with db.session_ctx():
            mail = Mail(subject=subject, message=html,
                        sender=uow.user.get_by_pk(from_user_id),
                        receiver=uow.user.get_by_pk(to_user_id))
            uow.add(mail)
            uow.commit()
