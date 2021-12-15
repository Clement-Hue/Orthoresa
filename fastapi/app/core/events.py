from dataclasses import dataclass
from typing import Callable

handlers = {}


def event(target):
    handlers[target] = {}
    return dataclass(target)


@event
class EmailChanged:
    value: str


def add_handler(event, func: Callable):
    handlers[event][func.__name__] = func


def remove_handler(event, func: Callable):
    handlers[event][func.__name__] = None


def event_handler(event):
    def decorate(func: Callable):
        add_handler(event, func)
        return func

    return decorate


def emit(event):
    for name, handler in handlers[type(event)].items():
        if handler is not None:
            handler(event)
