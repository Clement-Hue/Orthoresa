import json
from datetime import datetime, timedelta
import pytest
import pytz
from asgiref.sync import sync_to_async
from django.urls import reverse

from Ortho_panel.modules.rendez_vous.models import RendezVous
from users.factories import PatientFactory


@pytest.mark.django_db
def test_prise_de_rdv(client_factory):
    rdv_duration = timedelta(minutes=45)
    patient = PatientFactory(details__rdv_duration=rdv_duration)
    debut = datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC)
    res = client_factory(patient).post(reverse("prise_de_rendezVous"), {
        "debut": debut
    })
    rdv = RendezVous.objects.last()
    assert res.status_code == 201
    assert rdv.debut == debut
    assert rdv.fin == debut + rdv_duration
    assert rdv.commentaire == ""
    assert rdv.confirme is False
    assert rdv.pris_par == RendezVous.Role.PATIENT


@pytest.mark.django_db
def test_prise_rdv_reponse(client_factory):
    rdv_duration = timedelta(minutes=15)
    patient = PatientFactory(details__rdv_duration=rdv_duration)
    debut = datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC)
    res = client_factory(patient).post(reverse("prise_de_rendezVous"), {
        "debut": debut
    })
    rdv = RendezVous.objects.last()
    assert res.status_code == 201
    assert res.data['id'] == rdv.id
    assert res.data['debut'] == rdv.debut
    assert res.data['confirme'] == rdv.confirme


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_prise_rdv_notification(ortho_1_socket, patient1_ortho1_client):
    debut = datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC)
    await sync_to_async(patient1_ortho1_client.post)(reverse("prise_de_rendezVous"), {
        "debut": debut
    })
    rdv = await sync_to_async(RendezVous.objects.select_related("patient__Patient").last)()
    event = await ortho_1_socket.receive_output()
    data = json.loads(event['text'])
    assert data['id'] == rdv.id
    assert data['debut'] == str(rdv.debut)
    assert data['fin'] == str(rdv.fin)
    assert data["pseudo"] == rdv.patient.Patient.pseudo
    assert data["commentaire"] == rdv.commentaire
    assert data["confirme"] == rdv.confirme
    assert data["prisPar"] == rdv.pris_par
    await ortho_1_socket.disconnect()
