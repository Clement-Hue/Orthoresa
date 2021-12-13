from typing import Optional

from pydantic import Field, EmailStr

from app.api.endpoints.schemas import CamelCaseModel
from app.api.validators import Password


class BaseUser(CamelCaseModel):
    firstname: str = Field(max_length=20)
    lastname: str = Field(max_length=20)
    email: EmailStr
    phone_number: Optional[str] = Field(None, max_length=10)


class UserOutput(BaseUser):
    is_active: bool
    id: int

    class Config:
        orm_mode = True


class UserRegistrationInput(BaseUser):
    password: Password

class UserInput(BaseUser):
    pass