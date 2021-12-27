from pydantic.schema import datetime

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.events import Absence


class BaseAbsence(CamelCaseModel):
    start: datetime
    end: datetime
    reason: str

class AbsenceInput(BaseAbsence):
    pass

class AbsenceOutput(BaseAbsence):
    id: int

    @classmethod
    def serialize_absence(cls, abs: Absence):
        return cls.parse_obj({
            "id": abs.id,
            "start": abs.period.start,
            "end": abs.period.end,
            "reason": abs.reason
        })
