from datetime import datetime, timedelta

from freezegun import freeze_time

from app.api.main import fastapi
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import PatientFactory, RdvFactory, DoctorFactory


def test_not_a_patient(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).delete(fastapi.url_path_for("cancel_reservation",
                                                           reservation_id=1),
                                      json={
                                          "reason": "empéchement"
                                      })
    assert res.status_code == 403

def test_rdv_not_exist(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation",
                                                           reservation_id=1),
                                      json={
                                          "reason": "empéchement"
                                      })
    assert res.status_code == 404


def test_cancel_rdv(auth_client, db: DBTest):
    patient = PatientFactory()
    rdv = RdvFactory(confirm=True, patient=patient,
                     period__start=datetime.utcnow() + timedelta(days=2,
                                                                 minutes=1))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation",
                                                           reservation_id=rdv.id),
                                      json={
                                          "reason": "empéchement"
                                      })
    assert res.status_code == 204
    assert db.get(RendezVous, rdv.id) is None


#@pytest.mark.django_db
#def test_cancel_email(patient1_ortho1_client, patient1_ortho1, ortho_1,
#                      mocker: MockerFixture):
#    rdv = RdvFactory(patient=patient1_ortho1, confirme=True,
#                     debut=datetime.now(tz=pytz.UTC) + timedelta(weeks=1))
#    send = mocker.patch.object(RendezVousCanceled, "send")
#    email = mocker.patch.object(RendezVousCanceled, "__init__",
#                                return_value=None)
#    raison = "empéchement"
#    res = patient1_ortho1_client.delete(
#        reverse("reservation-detail", args=[rdv.id]), {
#            "raison": raison
#        })
#    assert res.status_code == 204
#    send.assert_called_with(to=[ortho_1.email])
#    email.assert_called_with(context={
#        "patient": rdv.patient,
#        "date_rdv": rdv.debut,
#        "raison": raison
#    })
#
#
#@pytest.mark.django_db
#def test_cancel_email_non_send(patient1_ortho1_client, patient1_ortho1,
#                               mocker: MockerFixture):
#    rdv = RdvFactory(patient=patient1_ortho1, confirme=False,
#                     debut=datetime.now(tz=pytz.UTC) + timedelta(weeks=1))
#    send = mocker.patch.object(RendezVousCanceled, "send")
#    res = patient1_ortho1_client.delete(
#        reverse("reservation-detail", args=[rdv.id]), {
#            "raison": ""
#        })
#    assert res.status_code == 204
#    send.assert_not_called()
#
@freeze_time("2021-01-01")
def test_too_late_cancel(auth_client):
    patient = PatientFactory()
    rdv = RdvFactory(patient=patient, confirm=True,
                     period__start=datetime.utcnow() + timedelta(days=1, hours=23))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
        ,json={
            "reason": "empéchement"
        })
    assert res.status_code == 400
    assert has_type_error(res, "cancel.too_late")

def test_can_cancel_late_if_not_confirmed(auth_client):
    patient = PatientFactory()
    rdv = RdvFactory(patient=patient, confirm=False,
                     period__start=datetime.utcnow() + timedelta(days=1, hours=23))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      ,json={
            "reason": "empéchement"
        })
    assert res.status_code == 204

#
#@pytest.mark.django_db(transaction=True)
#@pytest.mark.asyncio
#async def test_cancel_rdv_socket(patient1_ortho1_client, patient1_ortho1,
#                                 ortho_1_socket: WebsocketCommunicator,
#                                 ortho_1):
#    await ortho_1_socket.connect()
#    rdv = await sync_to_async(RdvFactory)(patient=patient1_ortho1)
#    raison = "empéchement"
#    await sync_to_async(patient1_ortho1_client.delete)(
#        reverse("reservation-detail", args=[rdv.id]), {
#            "raison": raison
#        })
#    data = {}
#    while data.get("event") != RDV_CANCELED:
#        data = await ortho_1_socket.receive_json_from()
#    assert data['id'] == rdv.id
#    assert data["debut"] == rdv.debut.strftime("%Y-%m-%dT%H:%M:%SZ")
#    assert data['confirme'] == rdv.confirme
#    assert data['pseudo'] == patient1_ortho1.details.pseudo
#    assert data['raison'] == raison
#    await ortho_1_socket.disconnect()
#