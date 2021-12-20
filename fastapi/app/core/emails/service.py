from smtplib import SMTPException

from celery import Celery
from jinja2 import Environment, select_autoescape, PackageLoader

from settings import settings

app = Celery(settings.PROJECT_NAME)
app.config_from_object(settings, namespace="CELERY")
env = Environment(loader=PackageLoader("app.core.emails"), autoescape=select_autoescape())

class EmailService:
    queue = []
    def new_email(self, to: str, template_name: str, data: dict):
        """
        Add an email to the queue, the emails will be sent once proceed is called
        """
        context = {"protocol" : "https", "domain": settings.DOMAIN,
                "site_name": settings.PROJECT_NAME}
        context.update(data)
        @app.task(autoretry_for=(SMTPException,))
        def send_mail(to: str, context: dict, template_name: str):
            template = env.get_template(template_name)
            template.render(context)

        send_mail.delay(to=to, context=context, template_name=template_name)

    def proceed(self):
        """
        Send all email added to the queue
        """
        pass