from app.core import event_bus
from app.core.exceptions import AlreadyExistEmail
from app.core.unit_of_work import uow
from app.modules.user.events import EmailChanged


@event_bus.handler(EmailChanged)
def check_email_uniqueness(e: EmailChanged):
    if uow.user.get_by_email(e.email):
        raise AlreadyExistEmail(e.email)
