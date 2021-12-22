from __future__ import annotations
from abc import ABC
from typing import TYPE_CHECKING,  Tuple
from dependency_injector.wiring import inject, Provide
from sqlalchemy.orm.exc import DetachedInstanceError

from app.core.emails.service import EmailService
from app.core.events import publish_queue, event_queue, init_event_queue

if TYPE_CHECKING:
    from app.core.unit_of_work import UnitOfWork, SQLAUnitOfWork


class CommandHandler(ABC):
    @inject
    def __init__(self, uow: UnitOfWork = Provide['uow']):
        self.uow = uow

    def execute(self, command):
        pass

class CommandMiddleware(ABC):
    def __init__(self):
        self.next = None

    def handle(self, command):
        pass

class CommandBus:
    commands = {}

    def __init__(self, *middlewares):
        self.middlewares: Tuple[CommandMiddleware] = middlewares + (self,)
        for i in range(len(self.middlewares) - 1) :
            self.middlewares[i].next = self.middlewares[i+1].handle

    @classmethod
    def subscribe(cls, handler, command):
        cls.commands[command] = handler

    def handle(self, command):
        init_event_queue()
        handler: CommandHandler = self.commands[type(command)]()
        res = handler.execute(command)
        publish_queue()
        return res

    def dispatch(self, command):
        res = self.middlewares[0].handle(command)
        return res

class TransactionMiddleware(CommandMiddleware):
    def __init__(self, uow: SQLAUnitOfWork):
        super().__init__()
        self.uow = uow

    def handle(self, command):
        response = self.next(command)
        self.uow.commit()
        return response


def command_handler(command):
    def handler(target):
        CommandBus.subscribe(handler=target, command=command)
        return target
    return handler