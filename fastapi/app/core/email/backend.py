import smtplib
import ssl
from abc import ABC
from typing import List, Union

from settings import settings

class BaseBackend(ABC):
    def __init__(self, host, port, user=None, password=None):
        self.host = host
        self.port = port
        self.user = user
        self.password = password

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        pass

    def send_mail(self, from_addr: str, to_addrs: Union[str, List[str]], msg:str):
        pass

class SMTPBackend(BaseBackend):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.smtp = None

    def __enter__(self):
        self.smtp = smtplib.SMTP(host=self.host, port=self.port)
        if settings.EMAIL_USE_TLS:
            ssl_context = ssl.create_default_context()
            self.smtp.starttls(context=ssl_context)
        if self.user and self.password:
            self.smtp.login(self.user, self.password)
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.smtp.quit()

    def send_mail(self, from_addr: str, to_addrs: Union[str, List[str]], msg:str):
        self.smtp.sendmail(from_addr=from_addr, to_addrs=to_addrs, msg=msg)


class ConsoleBackend(BaseBackend):
    def send_mail(self, from_addr: str, to_addrs: Union[str, List[str]], msg:str):
        print(f"FROM {from_addr}\n")
        print(f"TO {to_addrs}\n")
        print(msg)

class TestBackend(BaseBackend):
    pass