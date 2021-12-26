from typing import Optional

from pydantic import Field, EmailStr
from pydantic.schema import timedelta

from app.api.endpoints.schemas import CamelCaseModel
from app.api.endpoints.user.schemas import UserOutput, BaseUser, UserInput
from app.api.validators import Password
from app.modules.user import Patient

class ChangePatientInfoInput(CamelCaseModel):
    firstname: Optional[str] = Field(None, max_length=20, example="Pierre")
    lastname: Optional[str] = Field(None, max_length=20, example="Fariniez")
    email: Optional[EmailStr] = None
    phone_number: Optional[str] = Field(None, max_length=10, example="0686579014")
    rdv_duration: Optional[timedelta] = None
    pseudo: Optional[str] = None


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
