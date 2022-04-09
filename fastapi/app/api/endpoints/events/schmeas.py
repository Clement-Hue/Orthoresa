from pydantic import Field, root_validator
from pydantic.schema import datetime

from app.api.endpoints.schemas import CamelCaseModel


class BaseEvent(CamelCaseModel):
    start: datetime
    end: datetime

    @root_validator(skip_on_failure=True)
    def check_time(cls, values):
        if not values["start"] < values["end"]:
            raise ValueError("L'heure de fin ne peut être avant l'heure de début")
        return values


class RenewEventInput(CamelCaseModel):
    times: int = Field(..., description="Number of weeks to renew the event")
