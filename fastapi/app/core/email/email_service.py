from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from smtplib import SMTPException
from typing import Union
from html2text import html2text

from jinja2 import Environment, select_autoescape, PackageLoader, Template
from app.celery import app as celery
from app.core.utils import dyanmic_loader

from settings import settings

env = Environment(loader=PackageLoader("app.core.email"), autoescape=select_autoescape())


def send(to: str, template: Union[str, Template], data: dict = None):
    """
    Send a mail to the email pass as parameter

    :param to: email of the recipient
    :param template: template's name or jinja2 template's object
    :param data: data to populate the template
    """
    if data is None:
        data = {}
    context = {"protocol": "https", "domain": settings.DOMAIN,
               "site_name": settings.PROJECT_NAME}
    context.update(data)
    Backend = dyanmic_loader(settings.EMAIL_BACKEND)
    template = env.get_template(template)
    context = template.new_context(context)
    html = "".join(template.blocks["html_body"](context))
    subject = "".join(template.blocks["subject"](context))

    @celery.task(autoretry_for=(SMTPException,))
    def send_mail(to: str, subject: str, html: str):
        with Backend(host=settings.EMAIL_HOST, port=settings.EMAIL_PORT, user=settings.EMAIL_HOST_USER,
                         password=settings.EMAIL_HOST_PASSWORD, tls=settings.EMAIL_USE_TLS ) as server:
            mime = create_mime_message(subject=subject, html=html, to=to)
            server.send_mail(from_addr=settings.DEFAULT_FROM_EMAIL, to_addrs=to, msg=mime.as_string())
    send_mail.delay(to=to, subject=subject, html=html)


def create_mime_message(subject, html, to):
    """
    Create a MIME multipart mail message

    :param subject: subject of the message
    :param html: the html part of the mail
    :param to: email of the recipient
    :return: MIME multipart mail message
    """
    msg = MIMEMultipart("alternative")
    msg["From"] = settings.DEFAULT_FROM_EMAIL
    msg["To"] = to
    msg["Subject"] = subject
    msg.attach(MIMEText(html2text(html, "plain")))
    msg.attach(MIMEText(html, "html"))
    return msg
