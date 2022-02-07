from importlib import import_module
from smtplib import SMTPException

from jinja2 import Environment, select_autoescape, PackageLoader
from app.celery import app as celery
from app.core.email.backend import SMTPBackend
from app.core.utils import dyanmic_loader

from settings import settings

env = Environment(loader=PackageLoader("app.core.email"), autoescape=select_autoescape())


def send(to: str, template_name: str, data: dict = None):
    """
    Send a mail to the email pass as parameter
    """
    if data is None:
        data = {}
    context = {"protocol": "https", "domain": settings.DOMAIN,
               "site_name": settings.PROJECT_NAME}
    context.update(data)
    Backend = dyanmic_loader(settings.EMAIL_BACKEND)
    @celery.task(autoretry_for=(SMTPException,))
    def send_mail(to: str, context: dict, template_name: str):
        with Backend(host=settings.EMAIL_HOST, port=settings.EMAIL_PORT, user=settings.EMAIL_HOST_USER,
                         password=settings.EMAIL_HOST_PASSWORD) as server:
            template = env.get_template(template_name)
            msg = template.render(context)
            server.send_mail(from_addr=settings.DEFAULT_FROM_EMAIL, to_addrs=to, msg=msg)


    send_mail.delay(to=to, context=context, template_name=template_name)
