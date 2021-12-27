from dataclasses import dataclass
from datetime import time

from typing import TypedDict

from app.modules.user.doctor.models import Setting


class Day(TypedDict):
    activate: bool
    start: time
    end: time
    start_break: time
    end_break: time


class DaysList(TypedDict):
    mon: Day
    tue: Day
    wed: Day
    thu: Day
    fri: Day
    sat: Day


@dataclass
class RegisterDoctor:
    firstname: str
    lastname: str
    email: str
    password: str
    phone_number: str


@dataclass
class ChangeSetting:
    setting: Setting
    nb_open_week: int
    days: DaysList
