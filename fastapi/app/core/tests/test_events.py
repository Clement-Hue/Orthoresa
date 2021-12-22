import pytest
from pytest_mock import MockerFixture
from app.core.events import event, init_event_queue

from app.core.events import add_handler, event, emit, handlers, remove_handler, publish_queue, event_queue, \
    event_handler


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


def test_event_queue(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")
    @event
    class CustomEvent:
        pass
    add_handler(CustomEvent, handler, after_command=True)
    e1 = CustomEvent()
    e2 = CustomEvent()
    emit(e1)
    emit(e2)
    handler.assert_not_called()
    publish_queue()
    assert handler.call_count == 2
    assert event_queue.get() == []


def test_event_handler_decorator():
    @event
    class CustomEvent:
        pass
    @event_handler(CustomEvent, after_command=True)
    def handler(event):
        pass
    assert event_queue.get() == []
    e = CustomEvent()
    emit(e)
    assert event_queue.get() == [e]
    publish_queue()
    assert event_queue.get() == []
