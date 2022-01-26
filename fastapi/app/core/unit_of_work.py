from app.modules.events.absence.repository import  AbsenceRepository
from app.modules.events.rendez_vous.repository import  RendezVousRepository
from app.modules.user.patient.repository import  SQLAPatientRepository
from app.modules.user.repository import SQLAUserRepository
from app.modules.user.doctor.repository import SQLADoctorRepository
from app.persistences.sqla import db


class UnitOfWork:
    def __init__(self):
        self.doctor = SQLADoctorRepository()
        self.user = SQLAUserRepository()
        self.patient = SQLAPatientRepository()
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
