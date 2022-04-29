from typing import Optional, Literal

from pydantic import Field, EmailStr

from app.api.endpoints.schemas import CamelCaseModel
from app.api.validators import Password


class BaseUser(CamelCaseModel):
    firstname: str = Field(max_length=20, example="Pierre")
    lastname: str = Field(max_length=20, example="Fariniez")
    email: EmailStr
    phone_number: Optional[str] = Field(None, max_length=10, example="0686579014")


class UserOutput(BaseUser):
    is_active: bool
    id: int

    class Config:
        orm_mode = True


class RoleOutput(CamelCaseModel):
    role: Literal["Doctor", "Patient"]


class UserInput(BaseUser):
    pass


class ChangePasswordInput(CamelCaseModel):
    old_password: str
    password: Password
