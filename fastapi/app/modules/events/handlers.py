from fast_alchemy.event_bus import local_event_bus

from app.core.exceptions import OverlapRdv, OverlapAbs
from app.core.unit_of_work import uow
from app.modules.events.events import PeriodChanged


@local_event_bus.handler(PeriodChanged)
def event_overlapping_constraint(e: PeriodChanged):
    if uow.event.rendez_vous.get_all(start=e.period.start, end=e.period.end,
                                     event=e.event, doctor=e.event.doctor).first():
        raise OverlapRdv()
    if uow.event.absence.get_all(start=e.period.start, end=e.period.end,
                                 event=e.event, doctor=e.event.doctor).first():
        raise OverlapAbs()
