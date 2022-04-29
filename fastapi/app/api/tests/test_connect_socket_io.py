import pytest
from pytest_mock import MockerFixture
import socketio
from app.api import sockets
from app.api.sockets.auth import connect
from socketio.exceptions import ConnectionRefusedError

from app.core.tokens import AccessToken
from app.persistences.orm.factories import DoctorFactory, PatientFactory


@pytest.fixture()
async def socket_client(socket):
    doctor = DoctorFactory()
    token = AccessToken.for_user(doctor)
    sio = socketio.AsyncClient()
    await sio.connect(f"http://{socket.host}:{socket.port}", socketio_path="/sio/socket.io",
                      auth={"token": str(token)})
    yield sio
    await sio.disconnect()


def test_connect_doctor_socket(db, mocker: MockerFixture):
    doctor = DoctorFactory()
    token = AccessToken.for_user(doctor)
    enter_room = mocker.patch.object(sockets.sio, "enter_room")
    assert connect("custom-sid", {}, auth={"token": str(token)}) is True
    enter_room.assert_called_with("custom-sid", doctor.id)


def test_missing_token(mocker: MockerFixture):
    enter_room = mocker.patch.object(sockets.sio, "enter_room")
    with pytest.raises(ConnectionRefusedError) as exc:
        connect("sid", {}, auth=None)
    assert exc.value.error_args["message"] == "token is missing"
    enter_room.assert_not_called()


def test_invalid_token():
    with pytest.raises(ConnectionRefusedError) as exc:
        connect("sid", {}, auth={"token": "invalid token"})
    assert exc.value.error_args["message"] == "invalid token"


def test_is_not_doctor(db):
    patient = PatientFactory()
    token = AccessToken.for_user(patient)
    with pytest.raises(ConnectionRefusedError) as exc:
        connect("sid", {}, auth={"token": str(token)})
    assert exc.value.error_args["message"] == "Must be a doctor"
