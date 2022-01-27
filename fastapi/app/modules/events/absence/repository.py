from __future__ import annotations

from app.core.exceptions import NotFoundAbsence
from app.modules.events.absence.models import Absence
from app.modules.events.repository import EventRepository
from app.modules.repository import BaseRepository



class AbsenceRepository(BaseRepository, EventRepository):
    entity = Absence
    not_found_exception = NotFoundAbsence

