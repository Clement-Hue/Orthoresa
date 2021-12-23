from dataclasses import dataclass
from typing import Callable

from dependency_injector.wiring import Provide, inject
from sqlalchemy import orm


class EventBus:
    handlers = {}

    def __init__(self):
        self.queue = []

    @classmethod
    def event(cls, target):
        cls.handlers[target] = {}
        return dataclass(target)

    @classmethod
    def add_handler(cls, event, func: Callable, on_publish=False):
        cls.handlers[event][func.__name__] = {"func": func, "on_publish": on_publish}

    @classmethod
    def remove_handler(cls, event, func: Callable):
        cls.handlers[event][func.__name__] = None

    @classmethod
    def handler(cls, event, on_publish=False):
        def decorate(func: Callable):
            cls.add_handler(event, func, on_publish)
            return func

        return decorate

    def emit(self, event):
        for name, handler in self.handlers[type(event)].items():
            if handler is not None:
                if handler['on_publish']:
                    self.queue.append(event)
                else:
                    handler['func'](event)


    def publish_queue(self):
        for event in self.queue:
            for name, handler in self.handlers[type(event)].items():
                if handler is not None and handler['on_publish']:
                    handler['func'](event)
        self.queue = []


class EventBusMixin:
    @inject
    def __init__(self, event_bus: EventBus = Provide["event_bus"]):
        self.event_bus = event_bus

    @orm.reconstructor
    @inject
    def init_on_load(self, event_bus: EventBus = Provide["event_bus"]):
        """
        SQLAlchemy specific, allow sqla to init event_bus when objects are
        fetched from the db
        """
        self.event_bus = event_bus
