from typing import Optional

from pydantic import Field
from pydantic.schema import timedelta

from app.api.endpoints.user.schemas import UserOutput, BaseUser, UserInput
from app.api.validators import Password, optional
from app.modules.user.patient.models import Patient


@optional("firstname", "lastname", "phone_number", "email")
class ChangePatientInfoInput(UserInput):
    rdv_duration: Optional[timedelta]
    pseudo: Optional[str]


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


class PatientCreationInput(BaseUser):
    pass


class PatientRegistrationInput(BaseUser):
    doctor: int = Field(..., description="The id of the doctor of the patient")
    password: Password
