from app.modules.events.repository import EventRepository
from app.modules.events.absence.repository import AbsenceRepository
from app.modules.events.rendez_vous.repository import RendezVousRepository
from app.modules.mail.repository import MailRepository
from app.modules.user.doctor.repository import DoctorRepository
from app.modules.user.patient.repository import PatientRepository
from app.modules.user.repository import UserRepository
from app.persistences.sqla import db


class UnitOfWork:
    def __init__(self):
        self.doctor = DoctorRepository()
        self.user = UserRepository()
        self.patient = PatientRepository()
        self.event = EventRepository(abs=AbsenceRepository(), rdv=RendezVousRepository())
        self.mail = MailRepository()

    def add(self, entity):
        if isinstance(entity, list):
            db.session.add_all(entity)
        else:
            db.session.add(entity)
        db.session.flush()

    def delete(self, entity):
        db.session.delete(entity)

    def commit(self):
        db.session.commit()

    def rollback(self):
        db.session.rollback()

    def flush(self):
        db.session.flush()


uow = UnitOfWork()
