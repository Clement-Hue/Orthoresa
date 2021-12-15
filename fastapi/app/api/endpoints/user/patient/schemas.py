from pydantic.schema import timedelta

from app.api.endpoints.user.schemas import UserOutput
from app.modules.user import Patient


class PatientOutput(UserOutput):
    rdv_duration: timedelta
    pseudo: str


    @classmethod
    def serialize_patient(cls, pat: Patient):
        return cls.parse_obj({"id": pat.id,
                "is_active": pat.is_active,
                "phone_number": pat.phone_number,
                "firstname": pat.firstname,
                "lastname": pat.lastname,
                "email": pat.email,
                "rdv_duration": pat.details.rdv_duration,
                "pseudo": pat.details.pseudo})
