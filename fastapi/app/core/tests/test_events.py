import asyncio

import pytest
from pytest_mock import MockerFixture

from app.core.events import EventBus


def test_create_event():
    class FalseEvent:
        pass

    with pytest.raises(KeyError):
        assert EventBus.handlers[FalseEvent]

    @EventBus.event
    class CustomEvent:
        pass

    assert EventBus.handlers[CustomEvent] == {}


def test_handler(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")

    @EventBus.event
    class CustomEvent:
        pass
    event_bus = EventBus()
    event_bus.add_handler(CustomEvent, handler)
    custom_event = CustomEvent()
    event_bus.emit(custom_event)
    handler.assert_called_with(custom_event)


def test_event_queue(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")

    @EventBus.event
    class CustomEvent:
        pass
    event_bus = EventBus()
    event_bus.add_handler(CustomEvent, handler, on_publish=True)
    e1 = CustomEvent()
    e2 = CustomEvent()
    event_bus.emit(e1)
    event_bus.emit(e2)
    handler.assert_not_called()
    event_bus.publish_queue()
    assert handler.call_count == 2
    assert event_bus.queue == []


def test_event_handler_decorator():
    @EventBus.event
    class CustomEvent:
        pass

    @EventBus.handler(CustomEvent, on_publish=True)
    def handler(event):
        pass

    event_bus = EventBus()
    e = CustomEvent()
    event_bus.emit(e)
    assert event_bus.queue == [e]
    event_bus.publish_queue()
    assert event_bus.queue == []
