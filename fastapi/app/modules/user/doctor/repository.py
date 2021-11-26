from abc import abstractmethod
from typing import List

from app.modules.user.doctor.models import Doctor
from app.modules.user.repository import SQLAUserRepository
from app.modules.repository import BaseRepository


class DoctorRepository(BaseRepository):
    @abstractmethod
    def get_active_doctors(self) -> List[Doctor]:
        pass


class SQLADoctorRepository(DoctorRepository, SQLAUserRepository):

    def get_active_doctors(self):
        return self.session.query(Doctor).filter_by(is_active=True).all()