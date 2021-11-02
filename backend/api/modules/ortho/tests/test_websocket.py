import pytest
from asgiref.sync import sync_to_async
from channels.testing import WebsocketCommunicator
from rest_framework_simplejwt.tokens import RefreshToken

from api.modules.ortho.factories import OrthoFactory
from orthoresa.routing import application


@pytest.mark.asyncio
@pytest.mark.django_db
async def test_connection_ws():
    ortho = await sync_to_async(OrthoFactory)()
    tokens = RefreshToken.for_user(user=ortho)
    communicator = WebsocketCommunicator(application,
                                         f"/?token={tokens.access_token}")
    connected, subprotocol = await communicator.connect()
    assert connected
    await communicator.disconnect()


@pytest.mark.asyncio
@pytest.mark.django_db
async def test_mauvais_token_ws():
    communicator = WebsocketCommunicator(application, f"/?token=fff")
    connected, subprotocol = await communicator.connect()
    assert connected is False
    await communicator.disconnect()
