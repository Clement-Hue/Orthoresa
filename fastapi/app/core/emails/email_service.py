from smtplib import SMTPException

from jinja2 import Environment, select_autoescape, PackageLoader
from app.celery import app as celery

from settings import settings

env = Environment(loader=PackageLoader("app.core.emails"), autoescape=select_autoescape())


def send(to: str, template_name: str, data: dict = None):
    """
    Add an email to the queue, the emails will be sent once proceed is called
    """
    if data is None:
        data = {}
    context = {"protocol": "https", "domain": settings.DOMAIN,
               "site_name": settings.PROJECT_NAME}
    context.update(data)

    @celery.task(autoretry_for=(SMTPException,))
    def send_mail(to: str, context: dict, template_name: str):
        template = env.get_template(template_name)
        template.render(context)

    send_mail.delay(to=to, context=context, template_name=template_name)
