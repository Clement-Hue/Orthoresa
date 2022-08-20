from __future__ import annotations

import logging

from babel.dates import format_datetime
from html2text import html2text
from zoneinfo import ZoneInfo
from jinja2 import Environment, select_autoescape, PackageLoader, Template

from app.core.email.backend import EmailBackend
from app.core.utils import dynamic_loader
from settings import config
from email.message import EmailMessage
from dateutil import parser

logger = logging.getLogger(__name__)


def _datetime_format(date_str: str, date_format="dd MMMM yyyy 'à' HH:mm"):
    value = parser.parse(date_str).astimezone(ZoneInfo("Europe/Paris"))
    return format_datetime(value, format=date_format, locale="fr_FR")


env = Environment(loader=PackageLoader("app.core.email"), autoescape=select_autoescape())
env.filters["datetime"] = _datetime_format


class MailService:
    def __init__(self, backend: EmailBackend, default_from_addr: str = None, common_data: dict = None):
        self.backend = backend
        self.default_from_addr = default_from_addr
        self.common_data = common_data

    def send(self, to: str, template: str | Template, data: dict = None, from_addr: str = None):
        """
        Send a mail from a html template the recipient's mail pass as parameter.
        The template must have a subject and html_body block witch correspond respectively
        to the subject and content of the mail

        :param to: The recipient's mail address
        :param template: The name of the html template
        :param data: The data to populate the html template
        :param from_addr: Sender mail address, the default will be used if not specified
        :return: The subject and html content of the mail sent
        """
        assert from_addr is not None or self.default_from_addr is not None, "No from address is specified nor default"
        from_addr = from_addr if from_addr is not None else self.default_from_addr
        html, subject = self._load_mail_template(template, data)
        msg = self._create_email_message(subject=subject,
                                         from_addr=from_addr,
                                         html=html, to=to)
        with self.backend as server:
            try:
                server.send_mail(message=msg)
                logger.info(f"Mail '{template}' sent to {to} from {from_addr}")
            except Exception:
                logger.exception(f"Error occurred when sending '{template}' to {to} from {from_addr}")
                raise
        return subject, html

    def _load_mail_template(self, template: str | Template, data: dict = None):
        """
        Collect the mail's template and return the html and subject of the mail
        """
        context_dict = self.common_data.copy() if self.common_data is not None else {}
        if data is not None:
            context_dict.update(data)
        template = env.get_template(template)
        context = template.new_context(context_dict)
        html = "".join(template.blocks["html_body"](context))
        subject = "".join(template.blocks["subject"](context))
        subject = " ".join(subject.split())  # remove whitespace and newline
        return html, subject

    def _create_email_message(self, to: str, from_addr: str, subject: str, html: str):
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
        msg["From"] = from_addr
        msg["To"] = to
        msg.set_content(html2text(html))
        msg.add_alternative(html, subtype="html")
        return msg


mail_service = MailService(dynamic_loader(config.get("email.backend"))(
    host=config.get("email.host"), port=config.get("email.port"),
    user=config.get("email.host_user"),
    password=config.get("email.host_password"), tls=config.get("email.tls"))
    , default_from_addr=config.get("email.default_from_email"),
    common_data={"protocol": config.get("global.protocol"), "domain": config.get("global.domain"),
                 "site_name": config.get("project_name")})
