from dependency_injector.wiring import inject, Provide

from app.core.events import EmailChanged, event_handler
from app.core.unit_of_work import UnitOfWork


@event_handler(event=EmailChanged)
@inject
def handle_email_change(event: EmailChanged, uow: UnitOfWork = Provide["uow"]):
    uow.user.verify_email_uniqueness(event.value)

