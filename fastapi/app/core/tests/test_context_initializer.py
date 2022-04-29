from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core import event_bus

from app.core.exceptions import ApplicationException
from app.core.test_utils import custom_route
from app.persistences.sqla import db


def test_context_init_per_request(client, mocker: MockerFixture):
    @event_bus.event
    class CustomEvent:
        pass

    @event_bus.async_handler(CustomEvent)
    def handler(e):
        pass

    mocker.patch.object(event_bus, "clear_queue")
    event_bus.async_handler(CustomEvent)(handler)
    db_session = None

    def route():
        nonlocal db_session
        e1 = CustomEvent()
        event_bus.emit(e1)
        assert db_session != db.session
        db_session = db.session
        assert len(event_bus._queue.get()) == 1
        assert event_bus._queue.get() == [e1]

    with custom_route("/test", route, methods=["GET"], name="test_route"):
        client.get(fastapi.url_path_for("test_route"))
        client.get(fastapi.url_path_for("test_route"))


def test_publish_event_not_called_if_error_status(client, mocker: MockerFixture):
    publish_event = mocker.patch.object(event_bus, "publish_events")

    def route(request):
        raise ApplicationException(message="error", type="error")

    with custom_route("/test", route, methods=["GET"], name="test_route"):
        client.get(fastapi.url_path_for("test_route"))
        publish_event.assert_not_called()
