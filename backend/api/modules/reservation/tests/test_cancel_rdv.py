from datetime import datetime, timedelta

import pytest
import pytz
from asgiref.sync import sync_to_async
from channels.testing import WebsocketCommunicator
from django.urls import reverse
from pytest_mock import MockerFixture

from api.modules.event.rendez_vous.emails import RendezVousCanceled
from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.event.rendez_vous.models import RendezVous
from api.modules.ortho.consumers import RDV_CANCELED
from api.modules.patient.factories import PatientFactory
from orthoresa.utils import has_code_error


@pytest.mark.django_db
def test_cancel_rdv(client_factory):
    patient = PatientFactory()
    rdv = RdvFactory(confirme=True, patient=patient,
                     debut=datetime.now(tz=pytz.UTC) + timedelta(days=2,
                                                                 minutes=1))
    res = client_factory(patient).delete(
        reverse("reservation-detail", args=[rdv.id]), {
            "raison": "empéchement"
        })
    with pytest.raises(RendezVous.DoesNotExist):
        rdv.refresh_from_db()
    assert res.status_code == 204


@pytest.mark.django_db
def test_cancel_email(patient1_ortho1_client, patient1_ortho1, ortho_1,
                      mocker: MockerFixture):
    rdv = RdvFactory(patient=patient1_ortho1, confirme=True,
                     debut=datetime.now(tz=pytz.UTC) + timedelta(weeks=1))
    send = mocker.patch.object(RendezVousCanceled, "send")
    email = mocker.patch.object(RendezVousCanceled, "__init__",
                                return_value=None)
    raison = "empéchement"
    res = patient1_ortho1_client.delete(
        reverse("reservation-detail", args=[rdv.id]), {
            "raison": raison
        })
    assert res.status_code == 204
    send.assert_called_with(to=[ortho_1.email])
    email.assert_called_with(context={
        "patient": rdv.patient,
        "date_rdv": rdv.debut,
        "raison": raison
    })


@pytest.mark.django_db
def test_cancel_email_non_send(patient1_ortho1_client, patient1_ortho1,
                               mocker: MockerFixture):
    rdv = RdvFactory(patient=patient1_ortho1, confirme=False,
                     debut=datetime.now(tz=pytz.UTC) + timedelta(weeks=1))
    send = mocker.patch.object(RendezVousCanceled, "send")
    res = patient1_ortho1_client.delete(
        reverse("reservation-detail", args=[rdv.id]), {
            "raison": ""
        })
    assert res.status_code == 204
    send.assert_not_called()


@pytest.mark.django_db
def test_late_cancel(patient1_ortho1_client, patient1_ortho1):
    rdv = RdvFactory(patient=patient1_ortho1, confirme=True,
                     debut=datetime.now(tz=pytz.UTC) + timedelta(days=2))
    res = patient1_ortho1_client.delete(
        reverse("reservation-detail", args=[rdv.id]), {
            "raison": ""
        })
    assert res.status_code == 400
    assert has_code_error(res, "late-cancel")


@pytest.mark.django_db(transaction=True)
@pytest.mark.asyncio
async def test_cancel_rdv_socket(patient1_ortho1_client, patient1_ortho1,
                                 ortho_1_socket: WebsocketCommunicator,
                                 ortho_1):
    await ortho_1_socket.connect()
    rdv = await sync_to_async(RdvFactory)(patient=patient1_ortho1)
    raison = "empéchement"
    await sync_to_async(patient1_ortho1_client.delete)(
        reverse("reservation-detail", args=[rdv.id]), {
            "raison": raison
        })
    data = {}
    while data.get("event") != RDV_CANCELED:
        data = await ortho_1_socket.receive_json_from()
    assert data['id'] == rdv.id
    assert data["debut"] == rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ")
    assert data['confirme'] == rdv.confirme
    assert data['pseudo'] == patient1_ortho1.details.pseudo
    assert data['raison'] == raison
    await ortho_1_socket.disconnect()
