import pytz

from app.core.unit_of_work import UnitOfWork
from app.modules import Doctor, Setting, Schedule
from datetime import datetime


class DoctorService:
    def __init__(self, uow: UnitOfWork):
        self.uow = uow

    def register_doctor(self, firstname: str, lastname: str, email: str,
                        password: str, phone_number:str):
        doctor = Doctor(firstname=firstname, lastname=lastname, email=email,
                        password=password, phone_number=phone_number,
                        subscription_date=datetime.now(),
                        setting=Setting(open_week=3,
                                        mon=Schedule(), tue=Schedule(), wed=Schedule(),
                                        thu=Schedule(), fri=Schedule(), sat=Schedule()))
        self.uow.doctor.create(doctor)
        return doctor