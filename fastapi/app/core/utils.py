from contextlib import contextmanager

import pytest
from fastapi.openapi.models import Response
from passlib.context import CryptContext


def has_type_error(res: Response, type: str, field: str = None):
    data = res.json()
    for err in data["errors"]:
        if type == err["type"] and field == err.get("field", None):
            return True
    return False


def has_message_error(res: Response, message: str, field: str = None):
    data = res.json()
    for err in data["errors"]:
        if message == err["message"] and field == err.get("field", None):
            return True
    return False


pwd_context = CryptContext(schemes=["bcrypt", "django_pbkdf2_sha256"], deprecated="auto")


@contextmanager
def not_raises(exception):
    try:
        yield
    except exception:
        raise pytest.fail(f"DID RAISE {exception}")

class TestSession():
    def get_all(self, model):
        pass

    def get_last(self, model):
        pass
