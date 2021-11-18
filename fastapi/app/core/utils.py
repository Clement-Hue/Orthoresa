from fastapi.openapi.models import Response
from passlib.context import CryptContext


def has_type_error(res: Response, type: str):
    data = res.json()
    for err in data["errors"]:
        if type == err["type"]:
            return True
    return False

def has_message_error(res: Response, message: str):
    data = res.json()
    for err in data["errors"]:
        if message == err["message"]:
            return True
    return False

pwd_context = CryptContext(schemes=["bcrypt", "django_pbkdf2_sha256"], deprecated="auto")