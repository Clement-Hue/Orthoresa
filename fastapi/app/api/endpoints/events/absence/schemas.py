from pydantic import root_validator, Field
from pydantic.schema import datetime, Optional

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.events import Absence


class BaseAbsence(CamelCaseModel):
    start: datetime
    end: datetime
    reason: Optional[str] = Field(None, max_length=50, description="The reason of the absence")

class AbsenceInput(BaseAbsence):
    @root_validator(skip_on_failure=True)
    def check_time(cls, values):
        if not values["start"] < values["end"]:
            raise ValueError("L'heure de fin ne peut être avant l'heure de début")
        return values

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
