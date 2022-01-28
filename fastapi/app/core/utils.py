from contextlib import contextmanager
from datetime import datetime

import pytest
from fastapi.openapi.models import Response
from sqlalchemy.ext.mutable import MutableComposite

from app.core import event_bus
from app.persistences.sqla import db


@contextmanager
def context_initializer():
    """
    Initialize the session and the queue of events and close them at the end
    """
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


@contextmanager
def not_raises(exception):
    try:
        yield
    except exception:
        raise pytest.fail(f"DID RAISE {exception}")


def date_to_int(date: datetime):
    return int(date.timestamp())
