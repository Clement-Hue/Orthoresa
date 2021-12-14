from dependency_injector.wiring import inject, Provide

from app.core.events import ChangeEmail, handler
from app.core.unit_of_work import UnitOfWork


@handler(event=ChangeEmail)
@inject
def handle_email_change(event: ChangeEmail, uow: UnitOfWork = Provide["uow"]):
    uow.user.verify_email_uniqueness(event.value)

