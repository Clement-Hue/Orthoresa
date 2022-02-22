from __future__ import annotations

from zoneinfo import ZoneInfo
from dataclasses import dataclass
from datetime import time, datetime, timedelta, timezone
from typing import List, TYPE_CHECKING


from app.core.utils import Composite
from app.modules.user.models import User

if TYPE_CHECKING:
    from app.modules.events.absence.models import Absence
    from app.modules.events.models import Event
    from app.modules.events.rendez_vous.models import RendezVous
    from app.modules.user.patient.models import Details, Patient


class Doctor(User):
    def __init__(self, absences: List[Absence] = None, rdv: List[RendezVous] = None,
                 patients: List[Details] = None, setting: Setting = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.patients = [] if patients is None else patients
        self.rdv = [] if rdv is None else rdv
        self.absences = [] if absences is None else absences
        self.setting = setting


    def own_absence(self, abs: Absence):
        return abs.doctor == self

    def own_patient(self, pat: Patient):
        return pat.details.doctor == self

    def own_rendez_vous(self, rdv: RendezVous):
        return rdv.doctor == self

    def get_schedule_period(self, end_date: datetime, start_date: datetime,  events: List[Event],
                             rdv_duration: timedelta):
        """
        Get list of available schedule every 30 minutes of a period of time
        """
        list_schedule = []
        date = start_date
        while date <= end_date - rdv_duration:
            for event in events:
                if event.period.start - rdv_duration < date < event.period.end:
                    date = event.period.end.astimezone(tz=self.setting.tz)
            if end_date - rdv_duration >= date > datetime.now(tz=self.setting.tz) + timedelta(days=1):
                list_schedule.append(date.astimezone(tz=timezone.utc))
            date += timedelta(minutes=30)
        return list_schedule

    def __str__(self):
        return "Doctor"


class Schedule:

    def __init__(self, activate=True, start=time(9), end=time(17), start_break=time(12), end_break=time(14)):
        self.activate = activate
        self.start = start
        self.end = end
        self.start_break = start_break
        self.end_break = end_break

    def start_date(self, date: datetime):
        return date.replace(hour=self.start.hour, minute=self.start.minute)

    def end_date(self, date: datetime):
        return date.replace(hour=self.end.hour, minute=self.end.minute)

    def start_break_date(self, date: datetime):
        return date.replace(hour=self.start_break.hour, minute=self.start_break.minute)

    def end_break_date(self, date: datetime):
        return date.replace(hour=self.end_break.hour, minute=self.end_break.minute)

@dataclass
class DaysSetting(Composite):
    monday: Schedule
    tuesday: Schedule
    wednesday: Schedule
    thursday: Schedule
    friday: Schedule
    saturday: Schedule

    def __composite_values__(self):
        return self.monday, self.tuesday, self.wednesday, self.thursday, self.friday, \
               self.saturday

    def get_day_setting(self, date: datetime):
        """
        Retrieve the day's setting base on the weekday of the date

        :param date: The date from the weekday is retrieved
        """
        match date.weekday():
            case 0: return self.monday
            case 1: return self.tuesday
            case 2: return self.wednesday
            case 3: return self.thursday
            case 4: return self.friday
            case 5: return self.saturday
            case _: return None

class Setting:
    def __init__(self, nb_open_week: int, days: DaysSetting, doctor: Doctor = None):
        self.nb_open_week = nb_open_week
        self.days = days
        self.doctor = doctor

    @property
    def tz(self):
        return ZoneInfo("Europe/Paris")
