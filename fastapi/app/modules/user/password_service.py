from __future__ import annotations
from typing import TYPE_CHECKING
import string
import secrets

from passlib.context import CryptContext
if TYPE_CHECKING:
    from app.modules.user.models import User


def update_user_password(user: User, plain_password: str):
    valid, new_hash = pwd_context.verify_and_update(plain_password, user.password)
    if valid and new_hash:
        user.password = new_hash


def generate_password(passlen=6):
    """
    Generate a random password
    :param passlen: the length of the password
    :return: random password
    """
    s = string.ascii_letters + string.digits + string.punctuation
    return "".join(secrets.choice(s) for _ in range(passlen))


pwd_context = CryptContext(schemes=["pbkdf2_sha256", "django_pbkdf2_sha256"], deprecated="auto")