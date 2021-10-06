import pytest
from asgiref.sync import sync_to_async
from channels.db import database_sync_to_async
from django.urls import reverse
from channels.testing import WebsocketCommunicator
from rest_framework_simplejwt.tokens import RefreshToken

from Website.routing import application
from users.factories import OrthoFactory


def test_register_patient(api_client, ortho_1):
    res = api_client.post(reverse("patient_registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    assert res.status_code == 201


@sync_to_async
def create_ortho():
    ortho = OrthoFactory()
    tokens = RefreshToken.for_user(user=ortho)
    return ortho, tokens


@pytest.mark.asyncio
@pytest.mark.django_db
async def test_connection_ws():
    ortho, tokens = await create_ortho()
    communicator = WebsocketCommunicator(application, f"/?token={tokens.access_token}")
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


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_create_register_patient_notification(api_client):
    ortho, tokens = await create_ortho()
    communicator = WebsocketCommunicator(application, f"/?token={tokens.access_token}")
    connected, subprotocol = await communicator.connect()
    await sync_to_async( api_client.post)(reverse("patient_registration"), {
            "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
            "email": "pierre@hotmail.fr", "password": "password123!",
            "ortho": ortho.id
        })
    event = await communicator.receive_output()
    print(event)
    await communicator.disconnect()
