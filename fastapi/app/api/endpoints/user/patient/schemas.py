from typing import Optional

from pydantic import Field
from pydantic.schema import timedelta

from app.api.endpoints.schemas import CamelCaseModel
from app.api.endpoints.user.schemas import UserOutput, BaseUser, UserInput
from app.api.validators import Password
from app.modules.user.patient.models import Patient


class ChangePatientInfoInput(CamelCaseModel):
    rdv_duration: Optional[timedelta]
    firstname: Optional[str]
    lastname: Optional[str]


class PatientOutput(UserOutput):
    rdv_duration: timedelta

    @classmethod
    def serialize(cls, pat: Patient):
        return cls.parse_obj({"id": pat.id,
                              "is_active": pat.is_active,
                              "phone_number": pat.phone_number,
                              "firstname": pat.details.firstname,
                              "lastname": pat.details.lastname,
                              "email": pat.email,
                              "rdv_duration": pat.details.rdv_duration,
                              })


class PatientCreationInput(BaseUser):
    pass


class PatientRegistrationInput(BaseUser):
    doctor: int = Field(..., description="The id of the doctor of the patient")
    password: Password
