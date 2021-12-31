from pydantic import Field

from app.api.endpoints.events.schmeas import BaseEvent
from app.modules.events import RendezVous
from app.modules.user import UserType


class BaseRendezVous(BaseEvent):
    comment: str = Field(..., description="Note about the rendez-vous")
    confirm: bool = Field(...,description="Wether a rendez-vous is confirmed, a rendez-vous cannot be unconfirmed")

class RendezVousOutput(BaseRendezVous):
    id: int
    take_by: UserType


    @classmethod
    def serialize_rdv(cls, rdv: RendezVous):
        return cls.parse_obj({
            "id": rdv.id,
            "start": rdv.period.start,
            "end": rdv.period.end,
            "comment": rdv.comment,
            "confirm": rdv.confirm,
            "take_by": rdv.take_by
        })
