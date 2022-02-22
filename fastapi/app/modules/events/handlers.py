from app.core import event_bus
from app.core.exceptions import OverlapRdv, OverlapAbs
from app.core.unit_of_work import uow
from app.modules.events.events import PeriodChanged


@event_bus.handler(PeriodChanged)
def event_overlapping_constraint(e: PeriodChanged):
    if uow.event.rendez_vous.get_all(doctor=e.event.doctor, start=e.period.start, end=e.period.end,
                               event=e.event):
        raise OverlapRdv()
    if uow.event.absence.get_all(doctor=e.event.doctor, start=e.period.start, end=e.period.end,
                               event=e.event):
        raise OverlapAbs()
