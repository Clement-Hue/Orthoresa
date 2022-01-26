from __future__ import annotations
from typing import TYPE_CHECKING
from app.core import event_bus
from app.core.exceptions import OverlapRdv, OverlapAbs
from app.modules.events.events import PeriodChanged
from app.persistences.sqla import db
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.events.absence.models import Absence

if TYPE_CHECKING:
    from app.modules.events.models import Event, Period


def _check_overlapping(event_class, event: Event, period: Period):
    query = db.session.query(event_class) \
        .filter(event_class.debut < period.end, event_class.fin > period.start) \
        .filter_by(doctor=event.doctor)
    if isinstance(event, event_class):
        query = query.filter(event_class.id != event.id)
    return query.first()


@event_bus.handler(PeriodChanged)
def event_overlapping_constraint( e: PeriodChanged):
    if _check_overlapping(RendezVous, e.event, period=e.period):
        raise OverlapRdv()
    if _check_overlapping(Absence, e.event, period=e.period):
        raise OverlapAbs()
