from sqlalchemy.orm import Session

from app.core.interfaces import UnitOfWork
from app.persistences.database import SessionLocal
from app.persistences.repositories.user import SQLADoctorRepository, SQLAUserRepository


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session_factory=None):
        self.session: Session = SessionLocal() if session_factory is None else session_factory()
        super().__init__(doctor=SQLADoctorRepository(self.session),
                         user=SQLAUserRepository(self.session))

    def __enter__(self):
        pass

    def __exit__(self, exc_type, exc_val, exc_tb):
        if not exc_type:
            self.commit()
        else:
            self.rollback()

    def __del__(self):
        self.session.close()

    def begin(self):
        self.session.begin()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()