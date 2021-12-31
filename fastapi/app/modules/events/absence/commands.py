from datetime import datetime
from dataclasses import dataclass

from app.modules.events import Absence
from app.modules.user import Doctor


@dataclass
class CreateAbsence:
    doctor: Doctor
    start: datetime
    end: datetime
    reason: str

@dataclass
class ChangeAbsence:
    absence: Absence
    start: datetime
    end: datetime
    reason: str

@dataclass
class DeleteAbsence:
    absence: Absence

@dataclass
class RenewAbsence:
    absence: Absence
    times: int