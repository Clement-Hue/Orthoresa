from __future__ import annotations
from contextvars import ContextVar
from dataclasses import dataclass
from typing import Callable, Union, List, Any

_queue: ContextVar = ContextVar("event_queue", default=[])
events = {}


def init_queue():
    _queue.set([])


def clear_queue():
    _queue.get().clear()


def subscribe(event_list, func: Callable, on_publish=False):
    """
    Register an event handler for one or multiple events
    """
    event_list = event_list if isinstance(event_list, List) else [event_list]
    for event in event_list:
        events[event][func.__name__] = {"func": func, "on_publish": on_publish}


def unsubscribe(event, func: Callable):
    """
    Unregistered an event handler for an event
    """
    events[event][func.__name__] = None



def async_handler(events: Union[Any, List[Any]]):
    """
    Decorator of function which add a handler to a specific event.
    The handler is called when publish_event method is called
    :param events: The events to listen on
    """
    def decorate(fun: Callable):
        subscribe(events, fun, on_publish=True)
        return fun

    return decorate

def handler(events: Union[Any, List[Any]]):
    """
    Decorator of function which add a handler to a specific event.
    The handler is called once the event is emitted
    :param events: The events to listen on
    """
    def decorate(fun: Callable):
        subscribe(events, fun, on_publish=False)
        return fun

    return decorate


def emit(event):
    """
    Emit a specific event
    :param event: Event object to emit
    """
    for name, handler in events.get(type(event), {}).items():
        if handler is not None:
            if handler['on_publish']:
                queue = _queue.get()
                queue.append(event)
            else:
                handler['func'](event)


def publish_events():
    """
    WARNING: The queue has to initialized first

    Call all async handlers which are in the queue.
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
