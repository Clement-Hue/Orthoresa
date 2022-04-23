from pydantic import EmailStr

from app.api.endpoints.schemas import CamelCaseModel
from app.api.validators import Password


class AccessToken(CamelCaseModel):
    access: str


class RefreshToken(CamelCaseModel):
    refresh: str


class Tokens(AccessToken, RefreshToken):
    pass


class ForgetPasswordInput(CamelCaseModel):
    email: EmailStr


class ResetPasswordInput(CamelCaseModel):
    token: str
    password: Password


class LoginInput(CamelCaseModel):
    email: EmailStr
    password: str
