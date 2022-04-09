from __future__ import annotations

from app.core.exceptions import NotFoundAbsence
from .models import Absence
from app.modules.events.repository import BaseEventRepository


class AbsenceRepository(BaseEventRepository):
    entity = Absence
    not_found_exception = NotFoundAbsence

