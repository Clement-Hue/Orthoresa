from typing import Optional

from pydantic import EmailStr

from app.api.endpoints.schemas import CamelCaseModel
from app.api.endpoints.validators import Password


class DoctorOutput(CamelCaseModel):
    id: int
    firstname: str
    lastname: str
    email: EmailStr
    phone_number: Optional[str] = None

    class Config:
        orm_mode = True

class DoctorRegistrationInput(CamelCaseModel):
    firstname: str
    lastname: str
    email: EmailStr
    phone_number: Optional[str] = None
    password: Password
