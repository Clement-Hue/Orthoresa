from datetime import datetime, timedelta, timezone

from freezegun import freeze_time
from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.api.sockets import sio
from app.core.email import email_service
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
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
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    rdv = RdvFactory(confirm=True, patient=patient, doctor=doctor,
                     period__start=datetime.now(tz=timezone.utc) + timedelta(days=2,
                                                                             minutes=1))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation",
                                                           reservation_id=rdv.id),
                                      json={
                                          "reason": "empéchement"
                                      })
    assert res.status_code == 204
    assert db.get(RendezVous, rdv.id) is None


def test_cancel_mail(auth_client, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    send = mocker.patch.object(email_service, "send")
    rdv = RdvFactory(patient=patient, doctor=doctor, confirm=True,
                     period__start=datetime.now(tz=timezone.utc) + timedelta(weeks=1))
    reason = "empéchement"
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      , json={
            "reason": reason
        })
    assert res.status_code == 204
    send.assert_called_with(to=rdv.doctor.email, template="cancelled_rdv_email.html", data={
        "patient": {
            "firstname": patient.firstname,
            "lastname": patient.lastname
        },
        "rdv_start": rdv.period.start,
        "reason": reason
    })


def test_not_send_mail_rdv_not_confirmed(auth_client, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    send = mocker.patch.object(email_service, "send")
    rdv = RdvFactory(patient=patient, doctor=doctor, confirm=False,
                     period__start=datetime.now(tz=timezone.utc) + timedelta(weeks=1))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      , json={
            "reason": "empéchement"
        })
    assert res.status_code == 204
    send.assert_not_called()


@freeze_time("2021-01-01")
def test_too_late_cancel(auth_client):
    patient = PatientFactory()
    rdv = RdvFactory(patient=patient, confirm=True,
                     period__start=datetime.now(tz=timezone.utc) + timedelta(days=1, hours=23))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      , json={
            "reason": "empéchement"
        })
    assert res.status_code == 400
    assert has_type_error(res, "cancel.too_late")


def test_can_cancel_late_if_not_confirmed(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    rdv = RdvFactory(patient=patient, doctor=doctor, confirm=False,
                     period__start=datetime.now(tz=timezone.utc) + timedelta(days=1, hours=23))
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      , json={
            "reason": "empéchement"
        })
    assert res.status_code == 204


def test_cancel_reservation_notification(auth_client, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    rdv = RdvFactory(patient=patient, doctor=doctor)
    emit = mocker.patch.object(sio, "emit")
    reason = "empéchement"
    res = auth_client(patient).delete(fastapi.url_path_for("cancel_reservation", reservation_id=rdv.id)
                                      , json={
            "reason": reason
        })
    assert res.status_code == 204
    assert emit.call_args.args[0] == "cancelled_rdv"
    assert emit.call_args.args[1] == {
        "id": rdv.id, "start": rdv.period.start.isoformat(),
        "end": rdv.period.end.isoformat(),
        "confirm": False, "takeBy": UserType.Doctor,
        "comment": "",
        "patient": {
            "id": patient.id,
            "firstname": patient.details[0].firstname,
            "lastname": patient.details[0].lastname
        },
        "reason": reason
    }
    assert emit.call_args.kwargs["room"] == rdv.doctor.id
