from pydantic import Field, validator
from datetime import datetime

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType


class CancelReservationInput(CamelCaseModel):
    reason: str = Field(..., description="The reason of the cancellation, cannot be empty")


class ReservationInput(CamelCaseModel):
    start: datetime = Field(..., description="The time selected in the time's endpoint list")
    doctor: int = Field(..., description="Id of the doctor")


class ReservationOutput(CamelCaseModel):
    start: datetime
    end: datetime
    confirm: bool = Field(..., description="Wether a rendez-vous is confirmed, a rendez-vous cannot be unconfirmed. "
                                           "Once the rendez-vous is confirmed, an email is sent to the patient")
    id: int
    take_by: UserType

    @classmethod
    def serialize(cls, rdv: RendezVous):
        return cls.parse_obj({
            "id": rdv.id,
            "start": rdv.period.start,
            "end": rdv.period.end,
            "confirm": rdv.confirm,
            "take_by": rdv.take_by,
        })
