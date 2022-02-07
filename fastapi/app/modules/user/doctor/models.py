from __future__ import annotations

from dataclasses import dataclass
from datetime import time
from typing import List, TYPE_CHECKING

from app.core.utils import Composite
from app.modules.user.models import User

if TYPE_CHECKING:
    from app.modules.events.absence.models import Absence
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

    def __str__(self):
        return "Doctor"


class Schedule:

    def __init__(self, activate=True, start=time(9), end=time(17), start_break=time(12), end_break=time(14)):
        self.activate = activate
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
