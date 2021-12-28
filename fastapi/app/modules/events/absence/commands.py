from datetime import datetime
from dataclasses import dataclass

from app.modules.user import Doctor


@dataclass
class CreateAbsence:
    doctor: Doctor
    start: datetime
    end: datetime
    reason: str