import pytest
from asgiref.sync import sync_to_async
from django.urls import reverse
from channels.testing import WebsocketCommunicator
from rest_framework.utils import json
from rest_framework_simplejwt.tokens import RefreshToken

from Website.routing import application
from users.factories import OrthoFactory
from users.models import User


def test_register_patient(api_client, ortho_1):
    res = api_client.post(reverse("patient_registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    assert res.status_code == 201


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_create_register_patient_notification(api_client):
    ortho = await sync_to_async(OrthoFactory)()
    tokens = RefreshToken.for_user(user=ortho)
    communicator = WebsocketCommunicator(application, f"/?token={tokens.access_token}")
    await communicator.connect()
    await sync_to_async( api_client.post)(reverse("patient_registration"), {
            "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
            "email": "pierre@hotmail.fr", "password": "password123!",
            "ortho": ortho.id
        })
    pat = await sync_to_async(User.objects.last)()
    event = await communicator.receive_output()
    data = json.loads(event['text'])
    assert data['patient']['id'] == pat.id
    assert data['patient']['pseudo'] == "Emmanuel Pierre"
    assert data['patient']['isActive'] == False
    assert data['patient']['rdvDuration'] == "00:30:00"
    await communicator.disconnect()
