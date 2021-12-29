from asgiref.sync import async_to_sync
from dependency_injector.wiring import Provide, inject

from app.core.events import EventBus
from app.core.unit_of_work import UnitOfWork
from app.modules.events import PeriodChanged


@EventBus.handler(PeriodChanged)
@inject
async def check_overlapping_event(e: PeriodChanged, uow: UnitOfWork = Provide["uow"]):
    await uow.event.check_overalapping(e.period)
