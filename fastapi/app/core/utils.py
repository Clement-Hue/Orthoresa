from contextlib import contextmanager
from datetime import datetime

import pytest
from fastapi.openapi.models import Response
from passlib.context import CryptContext
from sqlalchemy.ext.mutable import MutableComposite

from app.core import event_bus
from app.persistences.sqla import db


@contextmanager
def context_initializer():
    try:
        db.init_session()
        event_bus.init_queue()
        yield
        db.session.commit()
        event_bus.publish_events()
    finally:
        db.close_session()
        event_bus.clear_queue()


class Composite(MutableComposite):
    def __setattr__(self, key, value):
        object.__setattr__(self, key, value)
        self.changed()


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


pwd_context = CryptContext(schemes=["pbkdf2_sha256", "django_pbkdf2_sha256"], deprecated="auto")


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

    def get(self, model, pk):
        pass

    def refresh(self, entity):
        pass


def date_to_int(date: datetime):
    return int(date.timestamp())