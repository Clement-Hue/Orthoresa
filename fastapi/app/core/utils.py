from contextlib import contextmanager
from datetime import datetime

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
        event_bus.clear_queue() # optional but to be sure


class Composite(MutableComposite):
    def __setattr__(self, key, value):
        object.__setattr__(self, key, value)
        self.changed()


def date_to_int(date: datetime):
    return int(date.timestamp())
