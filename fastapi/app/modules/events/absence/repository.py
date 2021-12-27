from abc import abstractmethod
from datetime import datetime

from app.modules.events.absence.models import Absence
from app.modules.repository import BaseRepository, SQLABaseRepository
from app.modules.user import Doctor


class AbsenceRepository(BaseRepository):

    @abstractmethod
    def get_absence(self, doctor: Doctor, start: datetime = None, end: datetime = None):
        """
        Get all absences of a doctor
        """
        pass

class SQLAAbsenceRepository(SQLABaseRepository ,AbsenceRepository):
    def get_absence(self, doctor: Doctor, start: datetime = None, end: datetime = None):
        query = self.session.query(Absence).filter_by(doctor=doctor)
        if start is not None:
            query = query.filter(Absence.fin >= start)
        if end is not None:
            query = query.filter(Absence.debut <= end)
        return query
