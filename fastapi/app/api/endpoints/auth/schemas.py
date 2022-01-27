from pydantic import EmailStr

from app.api.endpoints.schemas import CamelCaseModel


class Tokens(CamelCaseModel):
    refresh: str
    access: str


class LoginInput(CamelCaseModel):
    email: EmailStr
    password: str
