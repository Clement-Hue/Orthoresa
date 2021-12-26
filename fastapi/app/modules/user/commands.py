from __future__ import annotations
from dataclasses import dataclass
from app.modules.user import User


@dataclass
class DeleteAccount:
    user: User


@dataclass
class Login:
    email: str
    password: str


@dataclass
class ChangeUserInfo:
    firstname: str
    lastname: str
    email: str
    phone_number: str
    user: User

@dataclass
class ChangePassword:
    user: User
    old_password: str
    password: str