from datetime import datetime, time
from typing import List

from freezegun import freeze_time

from app.api.main import fastapi
from app.core.utils import has_type_error
from conftest import SessionTest
from app.modules.user.doctor.models import Doctor, Schedule
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_get_list_active_doctors(client):
    docs: List[Doctor] = [DoctorFactory(is_active=True), DoctorFactory(is_active=True),
                          DoctorFactory(is_active=False)]
    res = client.get(fastapi.url_path_for("get_doctors") + "?is_active=true")
    assert res.status_code == 200
    assert len(res.json()) == 2
    for data, doc in zip(res.json(), docs):
        assert len(data) == 6
        assert data['id'] == doc.id
        assert data['firstname'] == doc.firstname
        assert data['lastname'] == doc.lastname
        assert data['email'] == doc.email
        assert data['phoneNumber'] == doc.phone_number
        assert data['isActive'] == doc.is_active


def test_get_all_dcotors(client):
    docs: List[Doctor] = [DoctorFactory(is_active=True), DoctorFactory(is_active=True),
                          DoctorFactory(is_active=False)]
    res = client.get(fastapi.url_path_for("get_doctors"))
    assert res.status_code == 200
    assert len(res.json()) == 3


@freeze_time("2021-01-01")
def test_register_doctor(client, db: SessionTest):
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre",
        "email": "finge@hotmail.fr", "password": "Password123!",
    })
    assert res.status_code == 201
    doctor: Doctor = db.get_last(Doctor)
    schedule = db.get_all(Schedule)
    assert len(schedule) == 6
    assert doctor.setting.nb_open_week == 3
    assert doctor.firstname == "Pierre"
    assert doctor.lastname == "Finge"
    assert doctor.is_active == False
    assert doctor.email == "finge@hotmail.fr"
    assert doctor.verify_password("Password123!")
    for day in ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']:
        assert getattr(doctor.setting, day).start == time(9)
        assert getattr(doctor.setting, day).start_break == time(12)
        assert getattr(doctor.setting, day).end_break == time(14)
        assert getattr(doctor.setting, day).end == time(17)
    assert doctor.subscription_date == datetime(2021, 1, 1)


def test_register_doctor_response(client, db: SessionTest):
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre", "phoneNumber": "0648596254",
        "email": "finge@hotmail.fr", "password": "Password123!",
    })
    doc = db.get_last(Doctor)
    data = res.json()
    assert len(data) == 6
    assert data['id'] == doc.id
    assert data['firstname'] == doc.firstname
    assert data['lastname'] == doc.lastname
    assert data['email'] == doc.email
    assert data['phoneNumber'] == doc.phone_number
    assert data['isActive'] == doc.is_active


def test_invalid_password(client):
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre", "phoneNumber": "0648596254",
        "email": "pierre@hotmail.fr", "password": "pass",
    })
    assert has_type_error(res, "value_error.password", "password")


def test_invalid_email(client, db: SessionTest):
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre", "phoneNumber": "0648596254",
        "email": "finail.fr", "password": "Password123!",
    })
    doc = db.get_last(Doctor)
    assert doc is None
    assert has_type_error(res, "value_error.email", "email")


def test_email_already_exist(client):
    PatientFactory(email="pierre@hotmail.fr")
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "finge", "firstname": "pierre", "phoneNumber": "0648596254",
        "email": "pierre@hotmail.Fr", "password": "Password123!",
    })
    assert has_type_error(res, "already_exist.email")


def test_invalid_data(client):
    res = client.post(fastapi.url_path_for("register_doctor"), json={
        "lastname": "fffffffffffffffffffffffffffffffffffffff",
        "firstname": "ffffffffffffffffffffffffffffffffffffffff",
        "email": "finge@hotmail.fr", "password": "Password123!",
        "phoneNumber": "fffffffffffffffffff"
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.any_str.max_length", "phoneNumber")
    assert has_type_error(res, "value_error.any_str.max_length", "lastname")
    assert has_type_error(res, "value_error.any_str.max_length", "firstname")
