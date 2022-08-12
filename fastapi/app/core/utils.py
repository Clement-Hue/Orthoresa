import os
from contextlib import asynccontextmanager, contextmanager
from importlib import import_module
from typing import List
from pydantic import constr
from sqlalchemy.ext.mutable import MutableComposite

from app.core.exceptions import RequestError
from fast_alchemy.persistence.database import db

@contextmanager
def db_context_session():
    with db.session_ctx():
        yield
        db.session.commit()


@asynccontextmanager
async def context_initializer():
    """
    Initialize the session and the queue of events and close them at the end
    """
    try:
        yield
        db.session.commit()
    except RequestError:
        pass


def dynamic_loader(module_path):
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
