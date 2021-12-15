from dataclasses import dataclass

from pytest_mock import MockerFixture

from app.core.commands import CommandBus, CommandHandler, command_handler, CommandMiddleware


def test_create_command_handler():
    bus = CommandBus()
    @dataclass
    class Command:
        value: str

    @command_handler(Command)
    class Handler(CommandHandler):
        def execute(self, command):
            return "work"

    cmd = Command(value="test")
    assert bus.dispatch(cmd) == 'work'

def test_command_middleware(mocker: MockerFixture):
    class Middleware(CommandMiddleware):
        def handle(self, command):
            return self.next(command)
    mid_1 = Middleware()
    mid_2 = Middleware()
    spy_mid_1 = mocker.spy(mid_1, "handle")
    spy_mid_2 = mocker.spy(mid_2, "handle")
    bus = CommandBus(mid_1, mid_2)

    @dataclass
    class Command:
        value: str

    @command_handler(Command)
    class Handler(CommandHandler):
        def execute(self, command):
            return 'work'

    cmd = Command(value="test")
    assert bus.dispatch(cmd) == 'work'
    spy_mid_1.assert_called_with(cmd)
    spy_mid_2.assert_called_with(cmd)
