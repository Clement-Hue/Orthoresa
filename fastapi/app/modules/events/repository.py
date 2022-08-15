from __future__ import annotations

from datetime import datetime
from typing import List

from fast_sqlalchemy.persistence.database import Database

from app.modules.events.base_event_repository import BaseEventRepository
from app.modules.events.absence.repository import AbsenceRepository
from app.modules.events.rendez_vous.repository import RendezVousRepository

from app.modules.events.models import Event


class EventRepository(BaseEventRepository[Event]):
    def __init__(self, db: Database):
        super().__init__(db)
        self.absence = AbsenceRepository(db)
        self.rendez_vous = RendezVousRepository(db)

    def get_all(self, start: datetime = None, end: datetime = None, event: Event = None, **filter):
        list_event: List[Event] = []
        for event_repo in [self.rendez_vous, self.absence]:
            list_event += event_repo.get_all(start=start, end=end, event=event, **filter).all()
        return list_event
