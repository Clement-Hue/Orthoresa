from abc import ABC, abstractmethod

from sqlalchemy.orm import Session

from app.modules.events import SQLAAbsenceRepository
from app.modules.events.absence.repository import AbsenceRepository
from app.modules.events.rendez_vous.repository import RendezVousRepository, SQLARendezVousRepository
from app.modules.events.repository import EventRepository, SQLAEventRepository
from app.modules.user import UserRepository
from app.modules.user.patient.repository import PatientRepository, SQLAPatientRepository
from app.modules.user.repository import SQLAUserRepository
from app.modules.user.doctor.repository import SQLADoctorRepository
from app.modules.user.doctor.repository import DoctorRepository


class UnitOfWork(ABC):
    def __init__(self, doctor: DoctorRepository, user: UserRepository, patient: PatientRepository,
                 absence: AbsenceRepository, event: EventRepository, rendez_vous: RendezVousRepository):
        self.doctor = doctor
        self.user = user
        self.patient = patient
        self.absence = absence
        self.event = event
        self.rendez_vous = rendez_vous

    @abstractmethod
    def commit(self):
        pass

    @abstractmethod
    def rollback(self):
        pass


class SQLAUnitOfWork(UnitOfWork):
    def __init__(self, session_factory=None):
        self.session: Session = session_factory()
        super().__init__(doctor=SQLADoctorRepository(self.session),
                         user=SQLAUserRepository(self.session),
                         patient=SQLAPatientRepository(self.session),
                         absence=SQLAAbsenceRepository(self.session),
                         event=SQLAEventRepository(self.session),
                         rendez_vous=SQLARendezVousRepository(self.session))

    def __enter__(self):
        pass

    def __exit__(self, exc_type, exc_val, exc_tb):
        if not exc_type:
            self.commit()
        else:
            self.rollback()


    def close(self):
        self.session.close()

    def commit(self):
        self.session.commit()

    def rollback(self):
        self.session.rollback()