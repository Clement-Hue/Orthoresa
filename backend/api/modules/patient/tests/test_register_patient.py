from datetime import timedelta

import pytest
from asgiref.sync import sync_to_async
from channels.testing import WebsocketCommunicator
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken

from api.modules.ortho.consumers import NEW_PATIENT
from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.models import PatientDetails
from api.modules.user.models import User
from orthoresa.routing import application
from orthoresa.utils import has_field_error


@pytest.mark.django_db
def test_register_patient(api_client, ortho_1, django_assert_num_queries):
    with django_assert_num_queries(7):
        res = api_client.post(reverse("patient-registration"), {
            "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
            "email": "pierre@hotmail.fr", "password": "password123!",
            "ortho": ortho_1.id
        })
    details = PatientDetails.objects.last()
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
async def test_register_patient_notification(api_client, ortho_1_socket,
                                             ortho_1):
    await ortho_1_socket.connect()
    await sync_to_async(api_client.post)(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    pat = await sync_to_async(User.objects.last)()
    data = {}
    while data.get("event") != NEW_PATIENT:
        data = await ortho_1_socket.receive_json_from()
    assert data['patient']['id'] == pat.id
    assert data['patient']['pseudo'] == "Emmanuel Pierre"
    assert data['patient']['isActive'] == False
    assert data['patient']['rdvDuration'] == "00:30:00"
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_autre_ortho_non_receive_notification(api_client, ortho_1):
    ortho = await sync_to_async(OrthoFactory)()
    tokens = RefreshToken.for_user(user=ortho)
    communicator = WebsocketCommunicator(application,
                                         f"/?token={tokens.access_token}")
    await communicator.connect()
    await communicator.receive_json_from()
    await sync_to_async(api_client.post)(reverse("patient-registration"), {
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
