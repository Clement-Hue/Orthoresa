from abc import ABC

from sqlalchemy.orm import Session

from app.core.repositories import BaseRepository
from app.modules.user.doctor.repository import SQLADoctorRepository, DoctorRepository
from app.modules.user.repository import SQLAUserRepository
from app.repositories.database import SessionLocal


class UnitOfWork(ABC):
    def __init__(self, doctor: DoctorRepository, user: BaseRepository):
        self.doctor = doctor
        self.user = user

    def commit(self):
        pass

    def rollback(self):
        pass


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session_factory=None):
        self.session: Session = SessionLocal() if session_factory is None else session_factory()
        super().__init__(doctor=SQLADoctorRepository(self.session),
                         user=SQLAUserRepository(self.session))

    def __del__(self):
        self.session.close()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()

