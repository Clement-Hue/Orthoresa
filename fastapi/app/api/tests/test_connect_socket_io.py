import pytest
from app.api.sockets import connect
from socketio.exceptions import ConnectionRefusedError

from app.core.test_utils import has_received_data
from app.core.tokens import AccessToken
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_connect_doctor_socket(db):
    doctor = DoctorFactory()
    token = AccessToken.for_user(doctor)
    assert connect("sid", {}, auth={"token": str(token)}) is True

def test_missing_token():
    with pytest.raises(ConnectionRefusedError) as exc:
        connect("sid", {}, auth=None)
    assert exc.value.error_args["message"] == "token is missing"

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


@pytest.mark.asyncio
async def test_socket_io(socket_client):
    await socket_client.emit("custom", data="test")
    assert await has_received_data(socket_client, "custom") == "test"
