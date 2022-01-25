from contextvars import ContextVar
from dataclasses import dataclass
from typing import Callable

_queue: ContextVar = ContextVar("event_queue")
events = {}


def init_queue():
    _queue.set([])


def clear_queue():
    _queue.get().clear()


def subscribe(event, func: Callable, on_publish=False):
    events[event][func.__name__] = {"func": func, "on_publish": on_publish}


def unsubscribe(event, func: Callable):
    events[event][func.__name__] = None


def handler(event, on_publish=False):
    """
    Decorator of function which add a handler to a specific event
    :param event: The event to listen on
    :param on_publish: if true the handler is executed when the publish method
    is called, otherwise it's called immediately when the event is emitted
    """

    def decorate(func: Callable):
        subscribe(event, func, on_publish)
        return func

    return decorate


def emit(event):
    """
    Emit a specific event
    :param event: Event object to emit
    """
    for name, handler in events[type(event)].items():
        if handler is not None:
            if handler['on_publish']:
                queue = _queue.get()
                queue.append(event)
            else:
                handler['func'](event)


def publish_events():
    """
    Call all handlers with on_publish flag of events which are in the queue.
    This reset the queue of events.
    """
    for event in _queue.get():
        for name, handler in events[type(event)].items():
            if handler is not None and handler['on_publish']:
                handler['func'](event)
    clear_queue()


def event(target):
    """
    Decorator to register an event
    """
    events[target] = {}
    return dataclass(target)
