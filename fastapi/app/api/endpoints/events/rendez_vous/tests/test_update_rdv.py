from datetime import datetime, timezone

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.email import email_service
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.persistences.orm.factories import RdvFactory, DoctorFactory, PatientFactory, AbsenceFactory


def test_not_a_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).put(fastapi.url_path_for("update_rendez_vous", rdv_id=1), json={})
    assert res.status_code == 403


def test_rdv_not_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    rdv = RdvFactory()
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(datetime(year=2021, month=1, day=1, hour=9, minute=50)), "end": str(
            datetime(year=2021, month=1, day=1, hour=10, minute=10)),
        "comment": "un commentaire", "reason": "vacance",
        "confirm": True
    })
    assert res.status_code == 403


def test_rdv_not_exist(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=1), json={
        "start": str(datetime(year=2021, month=1, day=1, hour=9, minute=50)), "end": str(
            datetime(year=2021, month=1, day=1, hour=10, minute=10)),
        "comment": "un commentaire", "raeson": "vacance",
        "confirm": True
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.rdv")


def test_update_rdv(auth_client, db: DBTest):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor,
                     period__start=datetime(year=2021, month=1, day=1, hour=10,
                                            minute=0),
                     period__end=datetime(year=2021, month=1, day=1, hour=10, minute=20))
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50, tzinfo=timezone.utc)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10, tzinfo=timezone.utc)
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(start), "end": str(end),
        "comment": "un commentaire", "confirm": True
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 200
    assert rdv.period.start == start
    assert rdv.period.end == end
    assert rdv.comment == "un commentaire"
    assert rdv.confirm == True


def test_response_update_rdv(auth_client, db: DBTest):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor)
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(datetime(2021, 1, 1, hour=11)),
        "end": str(datetime(2021, 1, 1, hour=11, minute=20)),
        "comment": "un commentaire", "reason": "",
        "confirm": True
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.json() == {
        "id": rdv.id,
        "start": rdv.period.start.strftime("%Y-%m-%dT%H:%M:%S"),
        "end": rdv.period.end.strftime("%Y-%m-%dT%H:%M:%S"),
        "confirm": rdv.confirm,
        "comment": rdv.comment,
        "takeBy": rdv.take_by,
        "patient": {
            "id": rdv.patient.id,
            "firstname": rdv.patient.details.firstname,
            "lastname": rdv.patient.details.lastname
        }
    }


def test_unconfirmed_rdv(auth_client):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor, confirm=True)
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(datetime(2021, 1, 1, hour=11)),
        "end": str(datetime(2021, 1, 1, hour=11, minute=20)),
        "comment": "un commentaire", "reason": "vacance",
        "confirm": False
    })
    assert res.status_code == 400
    assert has_type_error(res, "unconfirmed.rdv")


def test_overlap_rdv(auth_client):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor)
    RdvFactory(
        period__start=datetime(year=2021, month=2, day=1, hour=10, minute=0),
        period__end=datetime(year=2021, month=2, day=1, hour=10, minute=20),
        patient__details__doctor=doctor
    )
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(datetime(2021, 2, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 2, 1, hour=10, minute=10)),
        "comment": "", "reason": "",
        "confirm": False
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.rdv")


def test_overlap_abs(auth_client):
    doctor = DoctorFactory()
    rdv = RdvFactory(patient__details__doctor=doctor)
    AbsenceFactory(period__start=datetime(year=2021, month=2,
                                          day=1, hour=10, minute=0),
                   period__end=datetime(year=2021, month=2, day=1, hour=10, minute=20),
                   doctor=doctor
                   )
    res = auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(datetime(2021, 2, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 2, 1, hour=10, minute=10)),
        "comment": "", "reason": "",
        "confirm": False
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.abs")


def test_mail_rdv_confirmed(auth_client, mocker: MockerFixture):
    send = mocker.patch.object(email_service, "send_and_save")
    doctor = DoctorFactory()
    start = datetime(2021, 1, 1, 11, 0, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, 11, 20, tzinfo=timezone.utc)
    patient = PatientFactory(details__doctor=doctor)
    rdv = RdvFactory(patient=patient, confirm=False)
    auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(start), "end": str(end),
        "comment": "un commentaire", "reason": "",
        "confirm": True
    })
    assert send.call_count == 1
    send.assert_called_with(from_user=doctor,to_user=patient, template="confirmed_rdv_email.html", data={
        "doctor": {
            "firstname": doctor.firstname, "lastname": doctor.lastname
        },
        "patient": {
            "firstname": patient.firstname, "lastname": patient.lastname
        },
        "rdv": {"start": start}
    })


def test_mail_change_rdv(auth_client, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    old_start = datetime(2021, 1, 1, 10, 0, tzinfo=timezone.utc)
    rdv = RdvFactory(patient=patient, confirm=True,
                     period__start=old_start)
    send = mocker.patch.object(email_service, "send_and_save")
    start = datetime(2021, 1, 1, 11, 0, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, 11, 20, tzinfo=timezone.utc)
    auth_client(doctor).put(fastapi.url_path_for("update_rendez_vous", rdv_id=rdv.id), json={
        "start": str(start), "end": str(end),
        "comment": "un commentaire", "reason": "vacance",
        "confirm": True
    })
    send.assert_called_with(from_user=doctor, to_user=patient, template="confirmed_rdv_changed.html", data={
        "doctor": {
            "firstname": doctor.firstname, "lastname": doctor.lastname
        },
        "patient": {
            "firstname": patient.firstname, "lastname": patient.lastname
        },
        "old_start": old_start,
        "new_start": start,
        "reason": "vacance"
    })
    assert send.call_count == 1
