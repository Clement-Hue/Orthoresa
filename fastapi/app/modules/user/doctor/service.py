from datetime import datetime, timedelta, timezone
from typing import List

import pytz

from app.core.unit_of_work import uow
from app.modules.events.models import Event
from app.modules.user.doctor.models import Doctor, DaysSetting, Schedule, Setting
from app.modules.user.patient.models import Patient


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


def _get_schedule_period(end_date: datetime, start_date: datetime, events: List[Event],
                         rdv_duration: timedelta, tz):
    """
    Get list of available schedule every 30 minutes of a period of time
    """
    list_schedule = []
    date = start_date
    while date <= end_date - rdv_duration:
        for event in events:
            if event.period.start - rdv_duration < date < event.period.end:
                date = event.period.end.astimezone(tz=tz)
        if end_date - rdv_duration >= date > datetime.now(tz=tz) + timedelta(days=1):
            list_schedule.append(date.astimezone(tz=timezone.utc))
        date += timedelta(minutes=30)
    return list_schedule


def get_schedules(patient: Patient, doctor: Doctor):
    """
    Get list of available schedule of a doctor based on patient's rdv duration
    """
    list_schedule = []
    now = datetime.now(tz=doctor.setting.tz).replace(microsecond=0, second=0)
    end = now + timedelta(weeks=doctor.setting.nb_open_week)
    events = sorted(uow.event.get_all(doctor=doctor, start=now, end=end),
                    key=lambda e: e.period.start)
    date = now
    while date <= end:
        day_setting = doctor.setting.days.get_day_setting(date)
        if day_setting and day_setting.activate is True:
            list_schedule += _get_schedule_period(start_date=day_setting.start_date(date),
                                                  end_date=day_setting.start_break_date(date),
                                                  rdv_duration=patient.get_doctor_details(doctor).rdv_duration, events=events,
                                                  tz=doctor.setting.tz)
            list_schedule += _get_schedule_period(start_date=day_setting.end_break_date(date),
                                                  end_date=day_setting.end_date(date),
                                                  rdv_duration=patient.get_doctor_details(doctor).rdv_duration, events=events,
                                                  tz=doctor.setting.tz)
        date += timedelta(days=1)
    return list_schedule
