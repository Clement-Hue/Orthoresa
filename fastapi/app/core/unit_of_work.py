from abc import ABC, abstractmethod

from sqlalchemy.orm import Session

from app.modules.events.absence.repository import AbsenceRepository, SQLAAbsenceRepository
from app.modules.events.rendez_vous.repository import RendezVousRepository, SQLARendezVousRepository
from app.modules.user import UserRepository
from app.modules.user.patient.repository import PatientRepository, SQLAPatientRepository
from app.modules.user.repository import SQLAUserRepository
from app.modules.user.doctor.repository import SQLADoctorRepository
from app.modules.user.doctor.repository import DoctorRepository
from app.persistences.sqla import db


class UnitOfWork(ABC):
    def __init__(self, doctor: DoctorRepository, user: UserRepository, patient: PatientRepository,
                 absence: AbsenceRepository,  rendez_vous: RendezVousRepository):
        self.doctor = doctor
        self.user = user
        self.patient = patient
        self.absence = absence
        self.rendez_vous = rendez_vous

    @abstractmethod
    def commit(self):
        pass

    @abstractmethod
    def rollback(self):
        pass

    @abstractmethod
    def add(self, entity):
        pass

    @abstractmethod
    def delete(self, entity):
        pass


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session_factory=None):
        self.session: Session = db.session
        super().__init__(doctor=SQLADoctorRepository(),
                         user=SQLAUserRepository(),
                         patient=SQLAPatientRepository(),
                         absence=SQLAAbsenceRepository(),
                         rendez_vous=SQLARendezVousRepository())

    def __enter__(self):
        pass

    def __exit__(self, exc_type, exc_val, exc_tb):
        if not exc_type:
            self.commit()
        else:
            self.rollback()

    def add(self, entity):
        db.session.add(entity)
        db.session.flush()

    def delete(self, entity):
        db.session.delete(entity)

    def close(self):
        self.session.close()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()

class Uow(UnitOfWork):
    def __init__(self):
        super().__init__(doctor=SQLADoctorRepository(),
                         user=SQLAUserRepository(),
                         patient=SQLAPatientRepository(),
                         absence=SQLAAbsenceRepository(),
                         rendez_vous=SQLARendezVousRepository())

    def add(self, entity):
        db.session.add(entity)
        db.session.flush()

    def delete(self, entity):
        db.session.delete(entity)


    def close(self):
        db.session.close()

    def commit(self):
        db.session.commit()

    def rollback(self):
        db.session.rollback()

uow = Uow()
