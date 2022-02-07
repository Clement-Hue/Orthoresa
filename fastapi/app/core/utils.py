from contextlib import contextmanager
from datetime import datetime
from importlib import import_module

from sqlalchemy.ext.mutable import MutableComposite

from app.core import event_bus
from app.core.exceptions import RequestError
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
    except RequestError:
        pass
    finally:
        db.close_session()
        event_bus.clear_queue() # optional but to be sure

def dyanmic_loader(module_path):
    """
    Load class, function or variable dynamically from a module thanks to the path pass as parameter
    """
    module, class_name = module_path.rsplit(".",1)
    module = import_module(module)
    return getattr(module, class_name)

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