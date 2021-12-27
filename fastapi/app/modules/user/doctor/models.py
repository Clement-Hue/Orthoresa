from __future__ import annotations

from dataclasses import dataclass
from datetime import time
from typing import List, TYPE_CHECKING

from app.core.exceptions import InvalidTime
from app.core.utils import Composite
from app.modules.user.models import User

if TYPE_CHECKING:
    from app.modules.events import Absence, RendezVous
    from app.modules.user import Details


class Doctor(User):
    def __init__(self, absences: List[Absence] = None, rdv: List[RendezVous] = None,
                 patients: List[Details] = None, setting: Setting = None, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.patients = [] if patients is None else patients
        self.rdv = [] if rdv is None else rdv
        self.absences = [] if absences is None else absences
        self.setting = setting


class Schedule:
    """
    Shouldn't be mutate
    """

    def __init__(self, activate=True, start=time(9), end=time(17), start_break=time(12), end_break=time(14)):
        self.activate = activate
        if not start < start_break < end_break < end:
            raise InvalidTime()
        self.start = start
        self.end = end
        self.start_break = start_break
        self.end_break = end_break


@dataclass
class DaysSetting(Composite):
    monday: Schedule
    tuesday: Schedule
    wednesday: Schedule
    thursday: Schedule
    friday: Schedule
    saturday: Schedule
    doctor: Schedule = None

    def __composite_values__(self):
        return self.monday, self.tuesday, self.wednesday, self.thursday, self.friday, \
               self.saturday


class Setting:
    def __init__(self, nb_open_week: int, days: DaysSetting, doctor: Doctor = None):
        self.nb_open_week = nb_open_week
        self.days = days
        self.doctor = doctor
