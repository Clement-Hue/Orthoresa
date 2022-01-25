from abc import abstractmethod
from typing import List

from sqlalchemy.orm import joinedload

from app.core.exceptions import NotFoundPatient
from app.modules.repository import BaseRepository
from app.modules.user.repository import SQLAUserRepository
from app.modules.user.doctor.models import Doctor
from app.modules.user.patient.models import Patient
from app.persistences.sqla import db
from app.persistences.orm import details_table, user_table


class PatientRepository(BaseRepository):
    @abstractmethod
    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None ) -> List[Patient]:
        pass


class SQLAPatientRepository(PatientRepository, SQLAUserRepository):
    entity = Patient
    not_found_exception = NotFoundPatient

    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None) -> List[Patient]:
        query = db.session.query(Patient)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query \
            .join(details_table, user_table.c.id == details_table.c.patient_id).filter_by(doctor_id=doctor.id) \
            .options(joinedload(Patient.details)) \
            .all()
