from abc import abstractmethod
from datetime import datetime
from typing import List

from app.core.exceptions import NotFoundAbsence
from app.modules.events.absence.models import Absence
from app.modules.repository import BaseRepository, SQLABaseRepository
from app.modules.user import Doctor


class AbsenceRepository(BaseRepository):

    @abstractmethod
    def get_absences(self, doctor: Doctor, start: datetime = None, end: datetime = None) -> List[Absence]:
        """
        Get all absences of a doctor
        """
        pass

    @abstractmethod
    def get_absence(self, id: int) -> Absence:
        """
        Get an existing absence based on its id
        :param id: The id of the absence to fetch
        :raise NotFoundAbsence: If the absence doesn't exist
        :return: the absence to fetch
        """
        pass

class SQLAAbsenceRepository(SQLABaseRepository ,AbsenceRepository):
    def get_absences(self, doctor: Doctor, start: datetime = None, end: datetime = None):
        query = self.session.query(Absence).filter_by(doctor=doctor)
        if start is not None:
            query = query.filter(Absence.fin >= start)
        if end is not None:
            query = query.filter(Absence.debut <= end)
        return query.all()

    def get_absence(self, id: int):
        abs = self.session.query(Absence).get(id)
        if not abs:
            raise NotFoundAbsence()
        return abs
