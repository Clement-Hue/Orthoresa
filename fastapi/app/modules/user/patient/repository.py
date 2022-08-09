from __future__ import annotations

from typing import List, TYPE_CHECKING

from sqlalchemy.orm import joinedload

from app.core.decorators import repository
from app.core.exceptions import NotFoundPatient
from app.modules.user.patient.models import Patient, Details
from app.modules.user.repository import UserRepository
from app.persistences.orm import details_table, user_table

if TYPE_CHECKING:
    from app.modules.user.doctor.models import Doctor


@repository("patient")
class PatientRepository(UserRepository):
    entity = Patient
    not_found_exception = NotFoundPatient

    def _get_attribute_entity(self, attr_name: str):
        return Details if attr_name in {"firstname", "lastname"} else self.entity

    def get_all(self, doctor: Doctor= None ,sort_by=None, **filter) -> List[Patient]:
        """
        Return all patients

        :param doctor: Return all patients of the doctor
        """
        query = super().get_all(sort_by=sort_by, **filter) \
            .join(details_table, user_table.c.id == details_table.c.patient_id)\
            .options(joinedload(Patient.details))
        if doctor is not None:
            query = query.filter_by(doctor_id=doctor.id)
        return query
