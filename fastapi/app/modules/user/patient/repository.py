from __future__ import annotations

from typing import List, TYPE_CHECKING

from sqlalchemy.orm import joinedload

from app.core.exceptions import NotFoundPatient
from app.modules.user.patient.models import Patient, Details
from app.modules.user.repository import UserRepository
from app.persistences.orm import details_table, user_table
from app.persistences.sqla import db

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor


class PatientRepository(UserRepository):
    entity = Patient
    not_found_exception = NotFoundPatient

    def sorting_entity(self, attr_name: str):
        return Details if attr_name in {"firstname", "lastname"} else self.entity

    def get_patients_of_doctor(self, doctor: Doctor, is_active: bool = None, sort_by: str = None) -> List[Patient]:
        query = super().get_all(sort_by=sort_by)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query \
            .join(details_table, user_table.c.id == details_table.c.patient_id).filter_by(doctor_id=doctor.id) \
            .options(joinedload(Patient.details)) \
            .all()
