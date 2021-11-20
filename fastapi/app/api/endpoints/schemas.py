from typing import List, Optional

from humps import camelize
from pydantic import BaseModel, EmailStr, Field

from app.api.endpoints.validators import Password


class CamelCaseModel(BaseModel):
    class Config:
        alias_generator = camelize
        allow_population_by_field_name = True


class Errors(CamelCaseModel):
    message: str
    field: Optional[str] = None
    type: str


class InvalidRequest(CamelCaseModel):
    errors: List[Errors]

class UserModel(CamelCaseModel):
    firstname: str = Field(max_length=20)
    lastname: str = Field(max_length=20)
    email: EmailStr
    phone_number: Optional[str] = Field(None, max_length=10)

class UserOutput(UserModel):
    id: int

    class Config:
        orm_mode = True


class UserInput(UserModel):
    password: Password