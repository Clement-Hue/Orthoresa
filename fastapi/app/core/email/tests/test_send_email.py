import ssl
from email.generator import Generator
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from html2text import html2text

from jinja2 import Template
import smtplib
from pytest_mock import MockerFixture

from app.core.email import email_service
from app.core.email.backend import DummyBackend, SMTPBackend
from settings import settings


def test_call_backend_email_service(mocker: MockerFixture):
    send_mail = mocker.patch.object(DummyBackend, "send_mail")
    mocker.patch.object(Generator, "_make_boundary", return_value="custom boudnary")
    to = "test@hotmail.fr"
    template = Template("""
    {% block subject  %}sujet du message{% endblock %}
    {% block html_body %}<p>body du message</p>{% endblock %}
    """)
    msg = MIMEMultipart("alternative")
    msg["From"] = settings.DEFAULT_FROM_EMAIL
    msg["To"] = "test@hotmail.fr"
    msg["Subject"] = "sujet du message"
    msg.attach(MIMEText("body du message\n\n", "plain"))
    msg.attach(MIMEText("<p>body du message</p>", "html"))
    email_service.send(to=to, template=template)
    send_mail.assert_called_with(from_addr=settings.DEFAULT_FROM_EMAIL, to_addrs=to, msg=msg.as_string())


def test_smtp_backend(mocker: MockerFixture):
    smtp = mocker.Mock()
    SMTP = mocker.patch.object(smtplib, "SMTP", return_value=smtp)
    context = mocker.Mock()
    mocker.patch.object(ssl, "create_default_context", return_value=context)
    with SMTPBackend(host="localhost", port=1025, user="user", password="pass", tls=True) as server:
        server.send_mail(from_addr="from", to_addrs="to", msg="msg")
    SMTP.assert_called_with(host="localhost", port=1025)
    smtp.starttls.assert_called_with(context=context)
    smtp.login.assert_called_with("user", "pass")
    smtp.sendmail.assert_called_with(from_addr="from", to_addrs="to", msg="msg")
    smtp.quit.assert_called()
