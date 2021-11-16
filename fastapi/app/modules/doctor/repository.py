from abc import ABC, abstractmethod

from sqlalchemy.orm import Session

from app.modules import Doctor


class DoctorRepository(ABC):
    @abstractmethod
    def get_active_doctors(self):
        pass

class SQLADoctorRepository(DoctorRepository):
    def __init__(self, session: Session):
        self.session = session

    def get_active_doctors(self):
        return self.session.query(Doctor).filter_by(is_active=True).all()

