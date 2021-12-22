from _contextvars import ContextVar
from dataclasses import dataclass
from typing import Callable, List

handlers = {}
event_queue = ContextVar("event_queue", default=[])


def event(target):
    handlers[target] = {}
    return dataclass(target)


def add_handler(event, func: Callable, after_command=False):
    handlers[event][func.__name__] = {"func": func, "postpone": after_command}


def remove_handler(event, func: Callable):
    handlers[event][func.__name__] = None


def event_handler(event, after_command=False):
    def decorate(func: Callable):
        add_handler(event, func, after_command)
        return func

    return decorate

def init_event_queue():
    event_queue.set([])

def emit(event):
    for name, handler in handlers[type(event)].items():
        if handler is not None:
            if handler['postpone']:
                queue = event_queue.get()
                queue.append(event)
                event_queue.set(queue)
            else:
                handler['func'](event)


def publish_queue():
    for event in event_queue.get():
        for name, handler in handlers[type(event)].items():
            if handler is not None and handler['postpone']:
                handler['func'](event)
    init_event_queue()
