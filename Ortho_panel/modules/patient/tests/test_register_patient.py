from datetime import timedelta

import pytest
from asgiref.sync import sync_to_async
from django.urls import reverse
from channels.testing import WebsocketCommunicator
from rest_framework.utils import json
from rest_framework_simplejwt.tokens import RefreshToken

from Website.routing import application
from Website.test.utils import has_field_error
from users.factories import OrthoFactory
from users.models import User, Patient


@pytest.mark.django_db
def test_register_patient(api_client, ortho_1):
    res = api_client.post(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    details = Patient.objects.last()
    assert res.status_code == 201
    assert details.rdv_duration == timedelta(minutes=30)
    assert details.pseudo == "Emmanuel Pierre"

@pytest.mark.django_db
def test_erreur_non_select_ortho(api_client):
    res = api_client.post(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
    })
    assert res.status_code == 400
    assert has_field_error(res, "ortho")


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_register_patient_notification(api_client ):
    ortho = await sync_to_async(OrthoFactory)()
    tokens = RefreshToken.for_user(user=ortho)
    communicator = WebsocketCommunicator(application, f"/?token={tokens.access_token}")
    await communicator.connect()
    await sync_to_async( api_client.post)(reverse("patient-registration"), {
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

@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_autre_ortho_non_receive_notification(api_client,ortho_1):
    ortho = await sync_to_async(OrthoFactory)()
    tokens = RefreshToken.for_user(user=ortho)
    communicator = WebsocketCommunicator(application, f"/?token={tokens.access_token}")
    await communicator.connect()
    await sync_to_async( api_client.post)(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    assert await communicator.receive_nothing() is True
    await communicator.disconnect()

@pytest.mark.django_db
def test_password_faible(api_client, ortho_1):
    res = api_client.post(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "1234",
        "ortho": ortho_1.id
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")
