import ssl
from logging.handlers import SMTPHandler


def smtp_handler_factory(host: str, port: int,toaddrs: list[str], fromaddr: str,
                         host_user: str, host_password: str):
    return SMTPHandler(
        mailhost=(host, port), fromaddr=fromaddr, toaddrs=toaddrs,
        subject="An error occurred", credentials=(host_user, host_password),
        secure=()
    )