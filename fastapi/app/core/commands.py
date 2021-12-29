from __future__ import annotations
from abc import ABC
from typing import TYPE_CHECKING,  Tuple
from dependency_injector.wiring import inject, Provide
from app.core.events import EventBus

if TYPE_CHECKING:
    from app.core.unit_of_work import UnitOfWork, SQLAUnitOfWork


class CommandHandler(ABC):
    @inject
    def __init__(self, uow: UnitOfWork = Provide['uow'],
                 event_bus: EventBus = Provide["event_bus"]):
        self.uow = uow
        self.event_bus = event_bus

    async def execute(self, command):
        pass

class CommandMiddleware(ABC):
    def __init__(self):
        self.next = None

    async def handle(self, command):
        pass

class CommandBus:
    commands = {}

    def __init__(self, *middlewares, event_bus: EventBus = Provide["event_bus"]):
        self.event_bus = event_bus
        self.middlewares: Tuple[CommandMiddleware] = middlewares + (self,)
        for i in range(len(self.middlewares) - 1) :
            self.middlewares[i].next = self.middlewares[i+1].handle

    @classmethod
    def handler(cls, command):
        def handler(target):
            cls.subscribe(handler=target, command=command)
            return target

        return handler


    @classmethod
    def subscribe(cls, handler, command):
        cls.commands[command] = handler

    async def handle(self, command):
        handler: CommandHandler = self.commands[type(command)]()
        res = await handler.execute(command)
        self.event_bus.publish_events()
        return res

    async def dispatch(self, command):
        """
        Resolve and execute a handler associate to the command
        :param command: command to execute
        :return: the result of the handler
        """
        res = await self.middlewares[0].handle(command)
        return res


class TransactionMiddleware(CommandMiddleware):
    def __init__(self, uow: SQLAUnitOfWork):
        super().__init__()
        self.uow = uow

    async def handle(self, command):
        response = await self.next(command)
        await self.uow.commit()
        return response

