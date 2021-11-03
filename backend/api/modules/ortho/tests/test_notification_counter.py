from datetime import datetime

import pytest
import pytz
from asgiref.sync import sync_to_async
from channels.testing import WebsocketCommunicator
from django.urls import reverse
from freezegun import freeze_time

from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.factories import PatientFactory


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_rdv_created(ortho_1_socket: WebsocketCommunicator,
                                     ortho_1):
    patient = await sync_to_async(PatientFactory)(details__ortho=ortho_1)
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await sync_to_async(RdvFactory)(patient=patient, confirme=False,
                                    debut=datetime(2021, 10, 10,
                                                   tzinfo=pytz.UTC))
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_rdv_change_confirme_false(
        ortho_1_socket: WebsocketCommunicator, ortho_1):
    rdv = await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                          confirme=True,
                                          debut=datetime(2021, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    rdv.confirme = False
    await sync_to_async(rdv.save)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_rdv_change_confirme_true(
        ortho_1_socket: WebsocketCommunicator, ortho_1):
    rdv = await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                          confirme=False,
                                          debut=datetime(2021, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    rdv.confirme = True
    await sync_to_async(rdv.save)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_rdv_change_debut(ortho_1_socket: WebsocketCommunicator,
                                          ortho_1):
    rdv = await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                          confirme=False,
                                          debut=datetime(2021, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    rdv.debut = datetime(2021, 10, 5, tzinfo=pytz.UTC)
    await sync_to_async(rdv.save)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_rdv_deleted(ortho_1_socket: WebsocketCommunicator,
                                     ortho_1):
    rdv = await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                          confirme=False,
                                          debut=datetime(2021, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    await sync_to_async(rdv.delete)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_get_notif_rdv_deleted_after_patient_deletion(ortho_1_socket: WebsocketCommunicator,
                                     patient1_ortho1):
    await sync_to_async(RdvFactory)(patient=patient1_ortho1,
                                          confirme=False,
                                          debut=datetime(3000, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 1
    await sync_to_async(patient1_ortho1.delete)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_register_patient_notification(
        ortho_1_socket: WebsocketCommunicator, ortho_1, api_client):
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 0
    await sync_to_async(api_client.post)(reverse("patient-registration"), {
        "nom": "Pierre", "prenom": "Emmanuel", "numero_tel": "",
        "email": "pierre@hotmail.fr", "password": "password123!",
        "ortho": ortho_1.id
    })
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 1
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_get_notif_patient_activation(
        ortho_1_socket: WebsocketCommunicator, ortho_1):
    pat = await sync_to_async(PatientFactory)(details__ortho=ortho_1,
                                              is_active=False)
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 1
    pat.is_active = True
    await sync_to_async(pat.save)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_get_notif_patient_deleted(ortho_1_socket: WebsocketCommunicator,
                                         ortho_1):
    pat = await sync_to_async(PatientFactory)(details__ortho=ortho_1,
                                              is_active=False)
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 1
    await sync_to_async(pat.delete)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 0
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_get_no_notif_ortho_created(ortho_1_socket: WebsocketCommunicator,
                                          ortho_1):
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 0
    await sync_to_async(OrthoFactory)(is_active=False)
    assert await ortho_1_socket.receive_nothing()
    await ortho_1_socket.disconnect()


@pytest.mark.django_db(transaction=True)
@freeze_time("2021-10-08")
@pytest.mark.asyncio
async def test_get_notif_patient_and_rdv(ortho_1_socket: WebsocketCommunicator,
                                         ortho_1):
    pat = await sync_to_async(PatientFactory)(details__ortho=ortho_1,
                                              is_active=False)
    await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                    confirme=False,
                                    debut=datetime(2021, 10, 10,
                                                   tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 1
    assert data["counters"]["rdv"] == 1
    await sync_to_async(pat.delete)()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["patient"] == 0
    assert data["counters"]["rdv"] == 1
    await ortho_1_socket.disconnect()

@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_get_no_notif_because_counter_unchanged(
        ortho_1_socket: WebsocketCommunicator,
        ortho_1):
    rdv = await sync_to_async(RdvFactory)(patient__details__ortho=ortho_1,
                                          confirme=True,
                                          debut=datetime(2021, 10, 10,
                                                         tzinfo=pytz.UTC))
    await ortho_1_socket.connect()
    data = await ortho_1_socket.receive_json_from()
    assert data["counters"]["rdv"] == 0
    await sync_to_async(rdv.delete)()
    assert await ortho_1_socket.receive_nothing()
    await ortho_1_socket.disconnect()