from typing import Optional

from pydantic import Field

from app.api.endpoints.events.schmeas import BaseEvent
from app.api.endpoints.schemas import CamelCaseModel
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType

_comment: str = Field(..., description="Note about the rendez-vous")


class PatientDetailsOutput(CamelCaseModel):
    id: int = Field(..., description="Id of the patient")
    firstname: str = Field(..., description="Custom firstname of the patient")
    lastname: str = Field(..., description="Custom lastname of the patient")


class BaseRendezVous(BaseEvent):
    confirm: bool = Field(..., description="Wether a rendez-vous is confirmed, a rendez-vous cannot be unconfirmed. "
                                           "Once the rendez-vous is confirmed, an email is sent to the patient")


class RendezVousOutput(BaseRendezVous):
    id: int
    patient: PatientDetailsOutput
    take_by: UserType
    comment: str = _comment

    @classmethod
    def serialize(cls, rdv: RendezVous):
        return cls.parse_obj({
            "id": rdv.id,
            "start": rdv.period.start,
            "end": rdv.period.end,
            "comment": rdv.comment,
            "confirm": rdv.confirm,
            "take_by": rdv.take_by,
            "patient": {
                "id": rdv.patient.id,
                "firstname": rdv.patient.get_doctor_details(rdv.doctor).firstname,
                "lastname": rdv.patient.get_doctor_details(rdv.doctor).lastname
            }
        })


class CancelledRendezVousOutput(RendezVousOutput):
    reason: Optional[str]


class RendezVousInput(BaseRendezVous):
    comment: str = _comment
    patient: int = Field(..., description="Id of the patient followed by the doctor")


class RendezVousUpdateInput(BaseRendezVous):
    comment: str = _comment
    reason: Optional[str] = Field("", description="The reason of changement of the the rendez-vous's start send to "
                                                  "the patient if the rendez-vous was confirmed")


class RendezVousDeleteInput(CamelCaseModel):
    reason: Optional[str] = Field("", description="The reason of the rendez-vous's deletion sent to the patient if "
                                                  "the rendez-vous was confirmed")
