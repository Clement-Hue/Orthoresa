from smtplib import SMTPException
from typing import Union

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
    msg = template.render(context)

    @celery.task(autoretry_for=(SMTPException,))
    def send_mail(to: str, msg: str):
        with Backend(host=settings.EMAIL_HOST, port=settings.EMAIL_PORT, user=settings.EMAIL_HOST_USER,
                         password=settings.EMAIL_HOST_PASSWORD, tls=settings.EMAIL_USE_TLS ) as server:
            server.send_mail(from_addr=settings.DEFAULT_FROM_EMAIL, to_addrs=to, msg=msg)
    send_mail.delay(to=to, msg=msg)
