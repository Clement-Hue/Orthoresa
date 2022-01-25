from pydantic import Field
from pydantic.schema import Optional

from app.api.endpoints.events.schmeas import BaseEvent
from app.modules.events.absence.models import Absence


class BaseAbsence(BaseEvent):
    reason: Optional[str] = Field(None, max_length=50, description="The reason of the absence")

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
