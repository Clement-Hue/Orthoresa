from __future__ import annotations

from datetime import datetime
from typing import TYPE_CHECKING

from app.core.exceptions import NotFoundAbsence
from app.modules.events.absence.models import Absence
from app.modules.events.repository import EventRepository
from app.modules.repository import BaseRepository
from app.persistences.sqla import db

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor


class AbsenceRepository(BaseRepository, EventRepository):
    entity = Absence
    not_found_exception = NotFoundAbsence

    def get_absences(self, doctor: Doctor, start: datetime = None, end: datetime = None):
        """
        Get all absences of a doctor
        """
        query = db.session.query(Absence).filter_by(doctor=doctor)
        if start is not None:
            query = query.filter(Absence.fin >= start)
        if end is not None:
            query = query.filter(Absence.debut <= end)
        return query.all()

