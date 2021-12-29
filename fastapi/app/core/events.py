import asyncio
from dataclasses import dataclass
from typing import Callable

from dependency_injector.wiring import Provide, inject
from sqlalchemy import orm


class EventBus:
    events = {}

    def __init__(self):
        self.queue = []

    @classmethod
    def event(cls, target):
        cls.events[target] = {}
        return dataclass(target)

    @classmethod
    def subscribe(cls, event, func: Callable, on_publish=False):
        cls.events[event][func.__name__] = {"func": func, "on_publish": on_publish}

    @classmethod
    def unsubscribe(cls, event, func: Callable):
        cls.events[event][func.__name__] = None

    @classmethod
    def handler(cls, event, on_publish=False):
        """
        Decorator of function which add a handler to a specific event
        :param event: The event to listen on
        :param on_publish: if true the handler is executed when the publish method
        is called, otherwise it's called immediately when the event is emitted
        """
        def decorate(func: Callable):
            cls.subscribe(event, func, on_publish)
            return func

        return decorate

    async def emit(self, event):
        """
        Emit a specific event
        :param event: Event object to emit
        """
        for name, handler in self.events[type(event)].items():
            if handler is not None:
                if handler['on_publish']:
                    self.queue.append(event)
                else:
                    await handler['func'](event)


    def publish_events(self):
        """
        Call all handlers with on_publish flag of events which are in the queue.
        This reset the queue of events.
        """
        for event in self.queue:
            for name, handler in self.events[type(event)].items():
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
