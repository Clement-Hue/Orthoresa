from smtplib import SMTPException
from typing import Union

from babel.dates import format_datetime
from html2text import html2text
from zoneinfo import ZoneInfo
from datetime import datetime
from jinja2 import Environment, select_autoescape, PackageLoader, Template
from app.celery import app as celery
from app.core.utils import dyanmic_loader
from email.message import EmailMessage

from settings import settings


def datetime_format(value: datetime, date_format="dd MMMM yyyy 'à' HH:mm"):
    value = value.astimezone(ZoneInfo("Europe/Paris"))
    return format_datetime(value,format=date_format, locale="fr_FR")


env = Environment(loader=PackageLoader("app.core.email"), autoescape=select_autoescape())
env.filters["datetime"] = datetime_format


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
    if data is None:
        data = {}
    context = {"protocol": settings.PROTOCOL, "domain": settings.DOMAIN,
               "site_name": settings.PROJECT_NAME}
    context.update(data)
    template = env.get_template(template)
    context = template.new_context(context)
    html = "".join(template.blocks["html_body"](context))
    subject = "".join(template.blocks["subject"](context))
    subject = " ".join(subject.split())  # remove whitespace and newline
    send_mail.delay(to=to, subject=subject, html=html)


def create_email_message(subject, html, to):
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
    msg["From"] = settings.DEFAULT_FROM_EMAIL
    msg["To"] = to
    msg.set_content(html2text(html))
    msg.add_alternative(html, subtype="html")
    return msg


@celery.task(autoretry_for=(SMTPException,))
def send_mail(to: str, subject: str, html: str):
    Backend = dyanmic_loader(settings.EMAIL_BACKEND)
    with Backend(host=settings.EMAIL_HOST, port=settings.EMAIL_PORT, user=settings.EMAIL_HOST_USER,
                 password=settings.EMAIL_HOST_PASSWORD, tls=settings.EMAIL_USE_TLS) as server:
        msg = create_email_message(subject=subject, html=html, to=to)
        server.send_mail(message=msg)
