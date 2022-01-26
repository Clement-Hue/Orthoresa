from app.core import event_bus
from app.core.exceptions import OverlapRdv, OverlapAbs
from app.core.unit_of_work import uow
from app.modules.events.events import PeriodChanged


@event_bus.handler(PeriodChanged)
def event_overlapping_constraint(e: PeriodChanged):
    if uow.rendez_vous.check_overlapping(e.event, period=e.period):
        raise OverlapRdv()
    if uow.absence.check_overlapping(e.event, period=e.period):
        raise OverlapAbs()
