from abc import abstractmethod
from typing import List

from app.modules.user.doctor.models import Doctor
from app.modules.user.repository import SQLAUserRepository
from app.modules.repository import BaseRepository


class DoctorRepository(BaseRepository):
    @abstractmethod
    def get_doctors(self, is_active: bool= None) -> List[Doctor]:
        pass


class SQLADoctorRepository(DoctorRepository, SQLAUserRepository):

    def get_doctors(self, is_active:bool = None):
        query = self.session.query(Doctor)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query.all()