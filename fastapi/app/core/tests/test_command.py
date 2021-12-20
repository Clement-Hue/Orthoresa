from dataclasses import dataclass

import pytest
from pytest_mock import MockerFixture

from app.core.commands import CommandBus, CommandHandler, command_handler, CommandMiddleware

@pytest.fixture
def Command():
    @dataclass
    class Command:
        value: str
    return Command

def test_create_command_handler(Command):
    bus = CommandBus()

    @command_handler(Command)
    class Handler(CommandHandler):
        def execute(self, command):
            return "work"

    cmd = Command(value="test")
    assert bus.dispatch(cmd) == 'work'

def test_command_middleware(mocker: MockerFixture, Command):
    class Middleware(CommandMiddleware):
        def handle(self, command):
            return self.next(command)
    mid_1 = Middleware()
    mid_2 = Middleware()
    spy_mid_1 = mocker.spy(mid_1, "handle")
    spy_mid_2 = mocker.spy(mid_2, "handle")
    bus = CommandBus(mid_1, mid_2)
    @command_handler(Command)
    class Handler(CommandHandler):
        def execute(self, command):
            return 'work'

    cmd = Command(value="test")
    assert bus.dispatch(cmd) == 'work'
    spy_mid_1.assert_called_with(cmd)
    spy_mid_2.assert_called_with(cmd)


def test_proceed_email(mocker: MockerFixture, Command):
    email_service = mocker.MagicMock()
    bus = CommandBus(email_service=email_service)
    @command_handler(Command)
    class Handler(CommandHandler):
        def execute(self, command):
            return "work"

    cmd = Command(value="test")
    bus.dispatch(cmd)
    email_service.proceed.assert_called()
