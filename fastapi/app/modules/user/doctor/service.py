from datetime import datetime

import pytz

from app.core.unit_of_work import uow
from app.modules.user.doctor.models import Doctor, DaysSetting, Schedule, Setting


def register_doctor(firstname: str, lastname: str, email: str, phone_number: str, password: str):
    doctor = Doctor(firstname=firstname, lastname=lastname, email=email,
                    phone_number=phone_number, subscription_date=datetime.now(tz=pytz.UTC),
                    setting=Setting(nb_open_week=3, days=DaysSetting(
                        monday=Schedule(), tuesday=Schedule(), wednesday=Schedule(),
                        thursday=Schedule(), friday=Schedule(), saturday=Schedule()))
                    )
    doctor.set_password(password)
    uow.add(doctor)
    return doctor


def change_doctor_setting(doctor: Doctor, nb_open_week: int, mon, tue, wed, thu, fri,
                          sat):
    setting = doctor.setting
    setting.nb_open_week = nb_open_week
    setting.days.monday = Schedule(**mon.dict())
    setting.days.tuesday = Schedule(**tue.dict())
    setting.days.wednesday = Schedule(**wed.dict())
    setting.days.thursday = Schedule(**thu.dict())
    setting.days.friday = Schedule(**fri.dict())
    setting.days.saturday = Schedule(**sat.dict())
    uow.flush()
