from __future__ import annotations

from datetime import datetime
from typing import List
from typing import TYPE_CHECKING

from app.core.decorators import repository
from app.modules.events.base_event_repository import BaseEventRepository
from app.modules.events.absence.repository import AbsenceRepository
from app.modules.events.rendez_vous.repository import RendezVousRepository

if TYPE_CHECKING:
    from app.modules.events import Event

@repository("event")
class EventRepository(BaseEventRepository):
    def __init__(self):
        self.absence = AbsenceRepository()
        self.rendez_vous = RendezVousRepository()

    def get_all(self, start: datetime = None, end: datetime = None, event: Event = None, **filter):
        list_event: List[Event] = []
        for event_repo in [self.rendez_vous, self.absence]:
            list_event += event_repo.get_all(start=start, end=end, event=event, **filter).all()
        return list_event
