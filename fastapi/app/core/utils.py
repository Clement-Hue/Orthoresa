from contextlib import asynccontextmanager, contextmanager
from datetime import datetime
from importlib import import_module
from typing import List

from pydantic import constr
from sqlalchemy.ext.mutable import MutableComposite

from app.core import event_bus
from app.core.exceptions import RequestError
from app.persistences.sqla import db

@contextmanager
def db_context_session():
    token = None
    try:
        token = db.init_session()
        yield
        db.session.commit()
    finally:
        db.close_session(token)


@asynccontextmanager
async def context_initializer():
    """
    Initialize the session and the queue of events and close them at the end
    """
    token = None
    try:
        token = db.init_session()
        event_bus.init_queue()
        yield
        db.session.commit()
        await event_bus.publish_events()
    except RequestError:
        pass
    finally:
        db.close_session(token)
        event_bus.clear_queue()  # optional but to be sure


def dyanmic_loader(module_path):
    """
    Load class, function or variable dynamically from a module thanks to the path pass as parameter
    """
    module, class_name = module_path.rsplit(".", 1)
    module = import_module(module)
    return getattr(module, class_name)


class Composite(MutableComposite):
    def __setattr__(self, key, value):
        object.__setattr__(self, key, value)
        self.changed()


def sort_by_type(attrs: List[str]):
    attrs = "|".join(attrs)
    regex = f"({attrs}).(asc|desc)"
    return constr(regex=f"^{regex}(,{regex})*$")
