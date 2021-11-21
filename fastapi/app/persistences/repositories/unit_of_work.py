from sqlalchemy.orm import Session

from app.core.interfaces import UnitOfWork
from app.persistences.database import SessionLocal
from app.persistences.repositories.user import SQLADoctorRepository, SQLAUserRepository


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session=None):
        self.session: Session = SessionLocal() if session is None else session
        super().__init__(doctor=SQLADoctorRepository(self.session),
                         user=SQLAUserRepository(self.session))

    def __del__(self):
        self.session.close()

    def begin(self):
        self.session.begin_nested()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()