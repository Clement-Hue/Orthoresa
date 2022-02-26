from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING, List

from app.modules.repository import BaseRepository
from app.persistences.sqla import db

if TYPE_CHECKING:
    from app.modules.events.absence.repository import AbsenceRepository
    from app.modules.events.rendez_vous.repository import RendezVousRepository
    from app.modules.events import Event


class BaseEventRepository(BaseRepository):
    def get_all(self, start: datetime= None, end: datetime=None, event: Event=None, order_by=None, **filter):
        """
        Get all specific event of a doctor. Start and end restrict to a period of time.
        You can specify an event to exclude from the result.

        :param start: return all which end after this date
        :param end: return all which start before this date
        :param event: specific event to exclude from the result
        """
        query = db.session.query(self.entity).filter_by(**filter)
        if start is not None:
            query = query.filter(self.entity.fin > start)
        if end is not None:
            query = query.filter(self.entity.debut < end)
        if isinstance(event, self.entity):
            query = query.filter(self.entity.id != event.id)
        if order_by:
            query = query.order_by(order_by)
        return query.all()

class EventRepository(BaseEventRepository):
    def __init__(self, **kwargs):
        """
        :param abs: AbsenceRepository
        :param rdv: RendezVousRepository
        """
        self.absence: AbsenceRepository = kwargs.get('abs')
        self.rendez_vous: RendezVousRepository = kwargs.get("rdv")
        self._event_repos = kwargs.values()

    def get_all(self, start: datetime= None, end: datetime=None, event: Event=None, **filter):
        list_event: List[Event] = []
        for event_repo in self._event_repos:
            list_event += event_repo.get_all(start=start, end=end, event=event, **filter)
        return list_event
