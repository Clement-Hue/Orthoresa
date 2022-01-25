import asyncio

import _queue
import pytest
from pytest_mock import MockerFixture

from app.core.events import EventBus, _queue


def test_create_event():
    class FalseEvent:
        pass

    with pytest.raises(KeyError):
        assert EventBus.events[FalseEvent]

    @EventBus.event
    class CustomEvent:
        pass

    assert EventBus.events[CustomEvent] == {}


def test_handler(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")

    @EventBus.event
    class CustomEvent:
        pass
    event_bus = EventBus()
    event_bus.subscribe(CustomEvent, handler)
    custom_event = CustomEvent()
    event_bus.emit(custom_event)
    handler.assert_called_with(custom_event)


def test_event_queue(mocker: MockerFixture):
    handler = mocker.MagicMock(__name__="handler")

    @EventBus.event
    class CustomEvent:
        pass
    event_bus = EventBus()
    event_bus.subscribe(CustomEvent, handler, on_publish=True)
    e1 = CustomEvent()
    e2 = CustomEvent()
    event_bus.emit(e1)
    event_bus.emit(e2)
    handler.assert_not_called()
    event_bus.publish_events()
    assert handler.call_count == 2
    assert _queue.get() == []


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
    assert _queue.get() == [e]
    event_bus.publish_events()
    assert _queue.get() == []
