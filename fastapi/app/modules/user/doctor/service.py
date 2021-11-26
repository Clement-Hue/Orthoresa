from app.core.interfaces import BaseService
from app.modules.setting import Setting, Schedule
from app.modules.user.doctor import Doctor
from datetime import datetime


class DoctorService(BaseService):
    def register_doctor(self, firstname: str, lastname: str, email: str,
                        password: str, phone_number:str):
        doctor = Doctor(firstname=firstname, lastname=lastname, email=email,
                        phone_number=phone_number, subscription_date=datetime.now(),
                        setting=Setting(open_week=3,
                                        mon=Schedule(), tue=Schedule(), wed=Schedule(),
                                        thu=Schedule(), fri=Schedule(), sat=Schedule()))
        doctor.set_password(password)
        self.uow.doctor.save(doctor)
        return doctor