from abc import ABC, abstractmethod
from typing import List

from sqlalchemy.orm import Session

from app.modules import Doctor
from app.modules.user.repository import SQLAUserRepository


class DoctorRepository(ABC):
    @abstractmethod
    def get_active_doctors(self) -> List[Doctor]:
        pass

    @abstractmethod
    def save(self, entity):
        pass

class SQLADoctorRepository(SQLAUserRepository, DoctorRepository):

    def get_active_doctors(self):
        return self.session.query(Doctor).filter_by(is_active=True).all()
