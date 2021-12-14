import pytest
from pytest_mock import MockerFixture

from app.core.events import add_handler, event, emit, handlers, remove_handler


def test_create_event():
    class FalseEvent:
        pass
    with pytest.raises(KeyError):
        assert handlers[FalseEvent]
    @event
    class CustomEvent:
        pass
    assert handlers[CustomEvent] == {}

def test_handler(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")
    @event
    class CustomEvent:
        pass
    add_handler(CustomEvent, handler)
    custom_event = CustomEvent()
    emit(custom_event)
    handler.assert_called_with(custom_event)

def test_remove_handler(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")
    @event
    class CustomEvent:
        pass
    add_handler(CustomEvent, handler)
    assert handlers[CustomEvent]["handler"] == handler
    remove_handler(CustomEvent, handler)
    assert handlers[CustomEvent]["handler"] == None
