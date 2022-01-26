from app.modules.events.absence.repository import  AbsenceRepository
from app.modules.events.rendez_vous.repository import  RendezVousRepository
from app.modules.user.patient.repository import PatientRepository
from app.modules.user.repository import UserRepository
from app.modules.user.doctor.repository import DoctorRepository
from app.persistences.sqla import db


class UnitOfWork:
    def __init__(self):
        self.doctor = DoctorRepository()
        self.user = UserRepository()
        self.patient = PatientRepository()
        self.absence = AbsenceRepository()
        self.rendez_vous = RendezVousRepository()

    def add(self, entity):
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
