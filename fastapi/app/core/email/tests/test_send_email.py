from jinja2 import Template
from pytest_mock import MockerFixture

from app.core.email import email_service
from app.core.email.backend import TestBackend
from settings import settings


def test_call_backend_email_service(mocker: MockerFixture):
    send_mail = mocker.patch.object(TestBackend, "send_mail")
    to = "test@hotmail.fr"
    template = Template("")
    email_service.send(to=to, template=template)
    send_mail.assert_called_with(from_addr=settings.DEFAULT_FROM_EMAIL, to_addrs=to, msg=template.render())