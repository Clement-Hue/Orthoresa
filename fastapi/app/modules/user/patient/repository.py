from abc import abstractmethod
from typing import List

from sqlalchemy.orm import joinedload

from app.core.exceptions import NotFoundPatient
from app.modules.repository import BaseRepository
from app.modules.user import SQLAUserRepository, Doctor, Patient
from app.persistences.orm import details_table, user_table


class PatientRepository(BaseRepository):
    @abstractmethod
    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None ) -> List[Patient]:
        pass

    @abstractmethod
    def get_patient(self, id: int) -> Patient:
        """
        Get a patient based on the id

        :param id: The id of the patient to fetch
        :raise NotFoundPatient: If the patient doesn't exist
        :return: The patient
        """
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
        pat = self.session.query(Patient).get(id)
        if not pat:
            raise NotFoundPatient()
        return pat
