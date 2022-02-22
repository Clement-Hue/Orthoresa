from __future__ import annotations

from app.core.exceptions import NotFoundAbsence
from app.modules.events.absence.models import Absence
from app.modules.events.repository import BaseEventRepository
from app.modules.repository import BaseRepository


class AbsenceRepository(BaseRepository, BaseEventRepository):
    entity = Absence
    not_found_exception = NotFoundAbsence

