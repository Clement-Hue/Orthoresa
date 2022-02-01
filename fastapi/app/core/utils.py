from contextlib import contextmanager
from datetime import datetime
from fastapi import Response
from sqlalchemy.ext.mutable import MutableComposite

from app.core import event_bus
from app.persistences.sqla import db


@contextmanager
def context_initializer():
    """
    Initialize the session and the queue of events and close them at the end
    """
    try:
        err = False
        def ctx(error):
            nonlocal err
            err = error
        db.init_session()
        event_bus.init_queue()
        yield ctx
        if not err:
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

def custom_route(fastapi):
    """
    Create a custom route for test and remove it at the end
    """

    @contextmanager
    def context_manager(*args, **kwargs):
        fastapi.add_route(*args, **kwargs)
        yield
        del fastapi.router.routes[-1]
    return context_manager