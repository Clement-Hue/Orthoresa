from abc import abstractmethod
from typing import List

from app.modules.repository import BaseRepository
from app.modules.user import SQLAUserRepository, Doctor, Patient
from app.persistences.orm import details_table, user_table


class PatientRepository(BaseRepository):
    @abstractmethod
    def get_active_patients_of_doctor(self, doctor: Doctor) -> List[Patient]:
        pass


class SQLAPatientRepository(PatientRepository, SQLAUserRepository):

    def get_active_patients_of_doctor(self, doctor: Doctor) -> List[Patient]:
        return self.session.query(Patient).filter_by(is_active=True)\
            .join(details_table, user_table.c.id == details_table.c.patient_id).filter_by(ortho_id=doctor.id).all()
