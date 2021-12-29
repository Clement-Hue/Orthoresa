from abc import abstractmethod
from typing import List

from app.modules.user.doctor.models import Doctor, Setting
from app.modules.user.repository import SQLAUserRepository
from app.modules.repository import BaseRepository
from app.core.exceptions import NotFoundDoctor


class DoctorRepository(BaseRepository):
    @abstractmethod
    async def get_doctors(self, is_active: bool= None) -> List[Doctor]:
        pass

    @abstractmethod
    async def get_doctor(self, id: int) -> Doctor:
        """
        Get the doctor based on his id
        :param id: id of the doctor to fetch from the database
        :raise NotFoundDoctor: if the doctor doesn't exist
        :return: The doctor fetched
        """
        pass

    @abstractmethod
    async def get_setting(self, doctor) -> Setting:
        """
        Fetch the doctor's setting
        """
        pass


class SQLADoctorRepository(DoctorRepository, SQLAUserRepository):

    async def get_doctor(self, id: int) -> Doctor:
        doctor = self.session.query(Doctor).get(id)
        if not doctor:
            raise NotFoundDoctor()
        return doctor


    async def get_doctors(self, is_active:bool = None):
        query = self.session.query(Doctor)
        if is_active is not None:
            query = query.filter_by(is_active=is_active)
        return query.all()

    async def get_setting(self, doctor: Doctor) -> Setting:
        return self.session.query(Setting).get(doctor.id)
