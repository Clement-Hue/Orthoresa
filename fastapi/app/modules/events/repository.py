from __future__ import annotations

from datetime import datetime
from abc import ABC
from typing import TYPE_CHECKING

from app.persistences.sqla import db

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor
    from app.modules.events import Event


class EventRepository(ABC):
    def get_all(self, doctor:Doctor, start: datetime= None, end: datetime=None, event: Event=None):
        """
        Get all specific event of a doctor. Start and end restrict to a period of time.
        You can specify an event to exclude from the result.

        :param doctor: the doctor who owns the event
        :param start: return all which end after this date
        :param end: return all which start before this date
        :param event: specific event to exclude from the result
        """
        query = db.session.query(self.entity).filter_by(doctor=doctor)
        if start is not None:
            query = query.filter(self.entity.fin > start)
        if end is not None:
            query = query.filter(self.entity.debut < end)
        if isinstance(event, self.entity):
            query = query.filter(self.entity.id != event.id)
        return query.all()
