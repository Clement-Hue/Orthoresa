from abc import ABC

from sqlalchemy.orm import Session

from app.modules.doctor.repository import SQLADoctorRepository, DoctorRepository
from app.repositories.orm.session import SessionLocal


class UnitOfWork(ABC):
    def __init__(self, doctor: DoctorRepository):
        self.doctor = doctor

    def commit(self):
        pass

    def rollback(self):
        pass


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session: Session = None):
        self.session = session or SessionLocal()
        super().__init__(doctor=SQLADoctorRepository(self.session))

    def __del__(self):
        self.session.close()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()

