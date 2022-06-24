from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.email import email_service
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import RdvFactory, DoctorFactory, PatientFactory


def test_not_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).delete(fastapi.url_path_for("delete_rendez_vous", rdv_id=1), json={
        "reason": "empéchement"
    })
    assert res.status_code == 403


def test_not_owner(auth_client):
    doctor = DoctorFactory()
    rdv: RendezVous = RdvFactory()
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_rendez_vous", rdv_id=rdv.id), json={
        "reason": ""
    })
    assert res.status_code == 403


def test_rdv_not_exist(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_rendez_vous", rdv_id=1), json={
        "reason": "empéchement"
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.rdv")


def test_delete_rdv(auth_client, mocker: MockerFixture, db: DBTest):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    rdv: RendezVous = RdvFactory(patient=patient, confirm=True)
    rdv_start = rdv.period.start
    send = mocker.patch.object(email_service, "send_and_save")
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_rendez_vous", rdv_id=rdv.id), json={
        "reason": "empéchement"
    })
    assert db.get(RendezVous, rdv.id) is None
    assert res.status_code == 204
    send.assert_called_with(from_user=doctor, to_user=patient, template="deleted_rdv_email.html", data={
        "patient": {
            "firstname": patient.firstname,
            "lastname": patient.lastname
        }, "doctor": {
            "firstname": doctor.firstname,
            "lastname": doctor.lastname
        },
        "rdv_start": rdv_start,
        "reason": "empéchement",
    })


def test_delete_unconfirmed_rdv(auth_client, mocker: MockerFixture, db: DBTest):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor, confirm=False)
    send = mocker.patch.object(email_service, "send")
    auth_client(doctor).delete(fastapi.url_path_for("delete_rendez_vous", rdv_id=rdv.id),
                               json={"raison": "empéchement"})
    assert db.get(RendezVous, rdv.id) is None
    send.assert_not_called()
