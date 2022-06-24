import ssl
from email.generator import Generator
from email.message import EmailMessage

from jinja2 import Template
import smtplib
from pytest_mock import MockerFixture

from app.core.email import email_service
from app.core.email.backend import DummyBackend, SMTPBackend
from app.core.test_utils import DBTest
from app.modules.mail.models import Mail
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_call_backend_email_service(mocker: MockerFixture):
    send_mail = mocker.patch.object(DummyBackend, "send_mail")
    mocker.patch.object(Generator, "_make_boundary", return_value="custom boudnary")
    to = "test@hotmail.fr"
    template = Template("""
    {% block subject  %}sujet du message{% endblock %}
    {% block html_body %}<p>body du message</p>{% endblock %}
    """)
    email_service.send(to=to, template=template)
    msg: EmailMessage = send_mail.call_args.kwargs["message"]
    assert msg.as_string() == """\
Subject: sujet du message
From: orthoresa@test.fr
To: test@hotmail.fr
MIME-Version: 1.0
Content-Type: multipart/alternative; boundary="custom boudnary"

--custom boudnary
Content-Type: text/plain; charset="utf-8"
Content-Transfer-Encoding: 7bit

body du message


--custom boudnary
Content-Type: text/html; charset="utf-8"
Content-Transfer-Encoding: 7bit
MIME-Version: 1.0

<p>body du message</p>

--custom boudnary--
"""


def test_smtp_backend(mocker: MockerFixture):
    smtp = mocker.Mock()
    SMTP = mocker.patch.object(smtplib, "SMTP", return_value=smtp)
    context = mocker.Mock()
    msg = EmailMessage()
    mocker.patch.object(ssl, "create_default_context", return_value=context)
    with SMTPBackend(host="localhost", port=1025, user="user", password="pass", tls=True) as server:
        server.send_mail(message=msg)
    SMTP.assert_called_with(host="localhost", port=1025)
    smtp.starttls.assert_called_with(context=context)
    smtp.login.assert_called_with("user", "pass")
    smtp.send_message.assert_called_with(msg=msg)
    smtp.quit.assert_called()

def test_save_mail_sent(db: DBTest):
    sender = DoctorFactory()
    receiver = PatientFactory()
    template = Template("""
    {% block subject  %}sujet du message{% endblock %}
    {% block html_body %}<p>body du message</p>{% endblock %}
    """)
    email_service.send_and_save(from_user=sender, to_user=receiver, template=template)
    mail: Mail = db.get_last(Mail)
    assert mail.subject == "sujet du message"
    assert mail.message == "<p>body du message</p>"
    assert mail.sender == sender
    assert mail.receiver == receiver


