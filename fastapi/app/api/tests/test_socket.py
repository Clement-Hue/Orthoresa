import pytest

from app.api import fastapi
from app.core.test_utils import has_received_data


@pytest.mark.asyncio
async def test_connect_doctor_to_socket(socket_client):
    await socket_client.emit("custom", data="test")
    assert await has_received_data(socket_client, "custom") == "test"
