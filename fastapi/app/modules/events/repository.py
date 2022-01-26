from __future__ import annotations
from typing import TYPE_CHECKING
from abc import ABC

from app.persistences.sqla import db
if TYPE_CHECKING:
    from app.modules.events import Period, Event


class EventRepository(ABC):
    def check_event_overlapping(self, event: Event, period: Period):
        query = db.session.query(self.entity) \
            .filter(self.entity.debut < period.end, self.entity.fin > period.start) \
            .filter_by(doctor=event.doctor)
        if isinstance(event, self.entity):
            query = query.filter(self.entity.id != event.id)
        return query.first()