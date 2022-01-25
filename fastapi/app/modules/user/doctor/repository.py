from abc import abstractmethod
from typing import List

from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.repository import SQLAUserRepository
from app.modules.repository import BaseRepository
from app.core.exceptions import NotFoundDoctor
from app.persistences.sqla import db


class DoctorRepository(BaseRepository):
    @abstractmethod
    def get_doctors(self, is_active: bool= None) -> List[Doctor]:
        pass

    def get_setting(self, doctor) -> Setting:
        """
        Fetch the doctor's setting
        """
        pass


class SQLADoctorRepository(DoctorRepository, SQLAUserRepository):
    entity = Doctor
    not_found_exception = NotFoundDoctor


    def get_doctors(self, is_active:bool = None):
        query = db.session.query(Doctor)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query.all()

    def get_setting(self, doctor: Doctor) -> Setting:
        return db.session.query(Setting).get(doctor.id)
