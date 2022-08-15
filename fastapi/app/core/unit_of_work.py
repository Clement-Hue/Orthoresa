from fast_alchemy.persistence.database import Database

from app.core.globals import db
from app.modules.events.repository import EventRepository
from app.modules.mail.repository import MailRepository
from app.modules.user.doctor.repository import DoctorRepository
from app.modules.user.patient.repository import PatientRepository
from app.modules.user.repository import UserRepository


class UnitOfWork:
    def __init__(self, db: Database):
        self.db = db
        self.user = UserRepository(db)
        self.patient = PatientRepository(db)
        self.doctor = DoctorRepository(db)
        self.event = EventRepository(db)
        self.mail = MailRepository(db)

    def add_all(self, entities):
        self.db.session.add_all(entities)
        self.db.session.flush()

    def add(self, entity):
        self.db.session.add(entity)
        self.db.session.flush()

    def delete(self, entity):
        self.db.session.delete(entity)

    def commit(self):
        self.db.session.commit()

    def rollback(self):
        self.db.session.rollback()

    def flush(self):
        self.db.session.flush()

    def refresh(self, entity):
        self.db.session.refresh(entity)


uow = UnitOfWork(db)
