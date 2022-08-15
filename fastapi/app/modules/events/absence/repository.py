from __future__ import annotations

from app.core.exceptions import NotFoundAbsence
from .models import Absence
from ..base_event_repository import BaseEventRepository


class AbsenceRepository(BaseEventRepository[Absence]):
    entity = Absence
    not_found_exception = NotFoundAbsence
