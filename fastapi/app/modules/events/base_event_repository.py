from __future__ import annotations

from datetime import datetime
from typing import TypeVar

from app.modules.repository import EntityRepository
from app.modules.events.models import Event

T = TypeVar("T", bound=Event)


class BaseEventRepository(EntityRepository[T]):
    def get_all(self, start: datetime = None, end: datetime = None, event: Event = None, **filter):
        """
        Get all specific event of a doctor. Start and end restrict to a period of time.
        You can specify an event to exclude from the result.

        :param start: return all which end after this date
        :param end: return all which start before this date
        :param event: specific event to exclude from the result
        """
        query = super().get_all(**filter)
        if start is not None:
            query = query.filter(self.entity.fin > start)
        if end is not None:
            query = query.filter(self.entity.debut < end)
        if isinstance(event, self.entity):
            query = query.filter(self.entity.id != event.id)
        return query
