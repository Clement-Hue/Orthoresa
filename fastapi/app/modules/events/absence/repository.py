from abc import abstractmethod
from datetime import datetime
from typing import List

from app.core.exceptions import NotFoundAbsence
from app.modules.events.absence.models import Absence
from app.modules.repository import BaseRepository, SQLABaseRepository
from app.modules.user.doctor.models import Doctor
from app.persistences.sqla import db


class AbsenceRepository(BaseRepository):

    @abstractmethod
    def get_absences(self, doctor: Doctor, start: datetime = None, end: datetime = None) -> List[Absence]:
        """
        Get all absences of a doctor
        """
        pass


class SQLAAbsenceRepository(SQLABaseRepository ,AbsenceRepository):
    entity = Absence
    not_found_exception = NotFoundAbsence

    def get_absences(self, doctor: Doctor, start: datetime = None, end: datetime = None):
        query = db.session.query(Absence).filter_by(doctor=doctor)
        if start is not None:
            query = query.filter(Absence.fin >= start)
        if end is not None:
            query = query.filter(Absence.debut <= end)
        return query.all()

