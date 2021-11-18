from fastapi.openapi.models import Response
from passlib.context import CryptContext


def has_error(res: Response, error):
    data = res.json()
    for err in data["errors"]:
        if error == err["type"]:
            return True
    return False


pwd_context = CryptContext(schemes=["bcrypt", "django_pbkdf2_sha256"], deprecated="auto")