import smtplib
import ssl
from abc import ABC, abstractmethod
from email.message import EmailMessage
from typing import Optional


class EmailBackend(ABC):
    def __init__(self, host, port, user=None, password=None, tls=False):
        self.host = host
        self.port = port
        self.user = user
        self.password = password
        self.tls = tls

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        pass

    def send_mail(self, message: EmailMessage):
        pass


class SMTPBackend(EmailBackend):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.smtp: Optional[smtplib.SMTP] = None

    def __enter__(self):
        self.smtp = smtplib.SMTP(host=self.host, port=self.port)
        if self.tls:
            ssl_context = ssl.create_default_context()
            self.smtp.starttls(context=ssl_context)
        if self.user and self.password:
            self.smtp.login(self.user, self.password)
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.smtp.quit()

    def send_mail(self, message: EmailMessage):
        self.smtp.send_message(msg=message)


class ConsoleBackend(EmailBackend):
    def send_mail(self, message: EmailMessage):
        print(message)


class DummyBackend(EmailBackend):
    pass
