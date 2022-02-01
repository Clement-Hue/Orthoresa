from copy import copy

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core import event_bus
from fastapi import Response

from app.core.exceptions import ApplicationException
from app.core.utils import custom_route
from app.persistences.sqla import db


def test_init_queue_on_request(client, mocker: MockerFixture):
    @event_bus.event
    class CustomEvent:
        pass

    @event_bus.async_handler(CustomEvent)
    def handler(e):
        pass

    app = copy(fastapi)
    mocker.patch.object(event_bus, "clear_queue")
    event_bus.async_handler(CustomEvent)(handler)
    def route(request):
        e1 = CustomEvent()
        event_bus.emit(e1)
        assert len(event_bus._queue.get()) == 1
        assert event_bus._queue.get() == [e1]
        return Response()
    with custom_route(fastapi)("/test", route, methods=["GET"], name="test_route"):
        client.get(fastapi.url_path_for("test_route"))
        client.get(fastapi.url_path_for("test_route"))

def test_publish_event_not_called_if_error_status(client, mocker: MockerFixture):
    publish_event = mocker.patch.object(event_bus, "publish_events")
    def route(request):
        raise ApplicationException(message="error", type="error")
    with custom_route(fastapi)( "/test", route, methods=["GET"], name="test_route"):
        client.get(fastapi.url_path_for("test_route"))
        publish_event.assert_not_called()
