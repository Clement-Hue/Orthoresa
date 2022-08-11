from fast_alchemy.event_bus import local_event_bus

from app.core.exceptions import AlreadyExistEmail
from app.core.unit_of_work import uow
from app.modules.user.events import EmailChanged


@local_event_bus.handler(EmailChanged)
def check_email_uniqueness(e: EmailChanged):
    if uow.user.get_by_email(e.email):
        raise AlreadyExistEmail(e.email)
