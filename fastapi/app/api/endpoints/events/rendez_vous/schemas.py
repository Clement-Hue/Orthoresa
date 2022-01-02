from pydantic import Field
from pydantic.schema import timedelta

from app.api.endpoints.events.schmeas import BaseEvent
from app.api.endpoints.schemas import CamelCaseModel
from app.modules.events import RendezVous
from app.modules.user import UserType

class PatientDetailsOutput(CamelCaseModel):
    id: int = Field(..., description="Id of the patient")
    pseudo: str = Field(...,description="Pseudo of the patient")

class BaseRendezVous(BaseEvent):
    confirm: bool = Field(...,description="Wether a rendez-vous is confirmed, a rendez-vous cannot be unconfirmed")

class RendezVousPatientOutput(BaseRendezVous):
    id: int
    take_by: UserType

class RendezVousDoctorOutput(BaseRendezVous):
    id: int
    patient: PatientDetailsOutput
    take_by: UserType
    comment: str = Field(..., description="Note about the rendez-vous")


    @classmethod
    def serialize_rdv(cls, rdv: RendezVous):
        return cls.parse_obj({
            "id": rdv.id,
            "start": rdv.period.start,
            "end": rdv.period.end,
            "comment": rdv.comment,
            "confirm": rdv.confirm,
            "take_by": rdv.take_by,
            "patient": {
                "id": rdv.patient.id,
                "pseudo": rdv.patient.details.pseudo,
            }
        })
