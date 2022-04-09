from datetime import timedelta, datetime, timezone
import json

from app.api.sockets import sio
from freezegun import freeze_time
from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.test_utils import has_type_error, DBTest
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory


@freeze_time("2021-01-01")
def test_register_patient(client, db: DBTest):
    doctor = DoctorFactory()
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "Password123!",
        "doctor": doctor.id
    })
    pat: Patient = db.get_last(Patient)
    assert res.status_code == 201
    assert pat.lastname == "Pierre"
    assert pat.firstname == "Emmanuel"
    assert pat.phone_number == ""
    assert pat.email == "pierre@hotmail.fr"
    assert pat.verify_password("Password123!")
    assert pat.details.doctor.id == doctor.id
    assert pat.subscription_date == datetime(2021, 1, 1, tzinfo=timezone.utc)
    assert pat.details.rdv_duration == timedelta(minutes=30)
    assert pat.details.pseudo == "Emmanuel Pierre"
    assert pat.is_active == False


@freeze_time("2021-01-01")
def test_notif_new_patient(client, db: DBTest, mocker: MockerFixture):
    doctor = DoctorFactory()
    emit = mocker.patch.object(sio, "emit")
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "Password123!",
        "doctor": doctor.id
    })
    pat: Patient = db.get_last(Patient)
    assert emit.call_args.args[0] == 'new_patient'
    assert emit.call_args.args[1] ==  {
        "firstname": "Emmanuel", "lastname": "Pierre",
        "phone_number": "", "email": "pierre@hotmail.fr", "is_active": False,
        "id": pat.id, "rdv_duration": 1800, "pseudo": "Emmanuel Pierre"
    }
    assert emit.call_args.kwargs['room'] == doctor.id
    assert res.status_code == 201


def test_register_patient_response(client, db: DBTest):
    doctor = DoctorFactory()
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "Password123!",
        "doctor": doctor.id
    })
    pat: Patient = db.get_last(Patient)
    data = res.json()
    assert res.status_code == 201
    assert len(data) == 8
    assert data["lastname"] == "Pierre"
    assert data["firstname"] == "Emmanuel"
    assert data["phoneNumber"] == ""
    assert data["email"] == "pierre@hotmail.fr"
    assert data["isActive"] == False
    assert data["id"] == pat.id
    assert data["rdvDuration"] == 1800
    assert data["pseudo"] == "Emmanuel Pierre"


def test_unknown_doctor(client):
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "Password123!",
        "doctor": 5
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.doctor")


def test_error_non_select_doctor(client):
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "Password123!",
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.missing", "doctor")


def test_weak_password(client):
    doctor = DoctorFactory()
    res = client.post(fastapi.url_path_for("register_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr", "password": "1234",
        "doctor": doctor.id
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.password", "password")


def test_email_already_exist(client):
    doctor = DoctorFactory(email="pierre@hotmail.fr")
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre", "phoneNumber": "0648596254",
        "email": "pierre@hotmail.Fr", "password": "Password123!",
        "doctor": doctor.id
    })
    assert has_type_error(res, "already_exist.email")
