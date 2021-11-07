from datetime import datetime, timedelta

import pytest
import pytz
from asgiref.sync import sync_to_async
from django.urls import reverse

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.event.rendez_vous.models import RendezVous
from api.modules.ortho.consumers import RDV_CREATED
from api.modules.patient.factories import PatientFactory
from orthoresa.utils import has_code_error


@pytest.mark.django_db
def test_prise_de_rdv(client_factory):
    rdv_duration = timedelta(minutes=45)
    patient = PatientFactory(details__rdv_duration=rdv_duration)
    debut = datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC)
    res = client_factory(patient).post(reverse("reservation-list"), {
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
    res = client_factory(patient).post(reverse("reservation-list"), {
        "debut": debut
    })
    rdv = RendezVous.objects.last()
    assert res.status_code == 201
    assert res.data['id'] == rdv.id
    assert res.data['debut'] == rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ")
    assert res.data['confirme'] == rdv.confirme


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_prise_rdv_notification(ortho_1_socket, patient1_ortho1_client):
    await ortho_1_socket.connect()
    debut = datetime(2021, 1, 1, hour=10, tzinfo=pytz.UTC)
    await sync_to_async(patient1_ortho1_client.post)(
        reverse("reservation-list"), {
            "debut": debut
        })
    rdv = await sync_to_async(
        RendezVous.objects.select_related("patient__details").last)()
    data = {}
    while data.get("event") != RDV_CREATED:
        data = await ortho_1_socket.receive_json_from()
    assert data['id'] == rdv.id
    assert data['debut'] == rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ")
    assert data['fin'] == rdv.fin.strftime("%Y-%m-%dT%H:%M:%SZ")
    assert data["pseudo"] == rdv.patient.details.pseudo
    assert data["commentaire"] == rdv.commentaire
    assert data["confirme"] == rdv.confirme
    assert data["prisPar"] == rdv.pris_par
    await ortho_1_socket.disconnect()


@pytest.mark.django_db
def test_overlap_rdv(patient1_ortho1_client, ortho_1):
    RdvFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        patient__details__ortho=ortho_1
    )
    res = patient1_ortho1_client.post(reverse("reservation-list"), {
        "debut": datetime(year=2021, month=1, day=1, hour=10, minute=10,
                          tzinfo=pytz.UTC),
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")


@pytest.mark.django_db
def test_overlap_abs(patient1_ortho1_client, ortho_1):
    AbsenceFactory(
        debut=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0, tzinfo=pytz.UTC),
        fin=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ortho=ortho_1
    )
    res = patient1_ortho1_client.post(reverse("reservation-list"), {
        "debut": datetime(year=2021, month=1, day=1, hour=10, minute=10,
                          tzinfo=pytz.UTC),
    })
    assert res.status_code == 400
    assert has_code_error(res, "overlap")
