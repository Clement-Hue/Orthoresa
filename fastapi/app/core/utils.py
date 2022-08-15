from typing import List
from pydantic import constr
from sqlalchemy.ext.mutable import MutableComposite
from importlib import import_module

from app.core.globals import config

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


def autoload():
    for module in config["autoload"].get(list):
        import_module(module)
