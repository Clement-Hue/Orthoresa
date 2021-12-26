from abc import abstractmethod
from typing import List

from sqlalchemy.orm import joinedload

from app.modules.repository import BaseRepository
from app.modules.user import SQLAUserRepository, Doctor, Patient
from app.persistences.orm import details_table, user_table


class PatientRepository(BaseRepository):
    @abstractmethod
    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None ) -> List[Patient]:
        pass

    @abstractmethod
    def get_patient(self, id: int) -> Patient:
        pass


class SQLAPatientRepository(PatientRepository, SQLAUserRepository):

    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None) -> List[Patient]:
        query = self.session.query(Patient)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query \
            .join(details_table, user_table.c.id == details_table.c.patient_id).filter_by(ortho_id=doctor.id) \
            .options(joinedload(Patient.details)) \
            .all()

    def get_patient(self, id: int) -> Patient:
        return self.session.query(Patient).get(id)
