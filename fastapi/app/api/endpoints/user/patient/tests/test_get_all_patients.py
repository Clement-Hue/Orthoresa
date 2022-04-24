from typing import List

from app.api.main import fastapi
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_all_patients"))
    assert res.status_code == 401
    assert res.headers['WWW-Authenticate'] == 'Bearer'


def test_not_a_doctor(auth_client):
    res = auth_client(PatientFactory()).get(fastapi.url_path_for("get_all_patients"))
    assert res.status_code == 403


def test_get_active_patients_list(auth_client):
    doctor = DoctorFactory()
    patients = [PatientFactory(details__doctor=doctor),
                PatientFactory(details__doctor=doctor, details__lastname="Aribas"),
                PatientFactory(details__doctor=doctor, is_active=False, details__firstname="Pierre")]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?is_active=true")
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 2
    for data, pat in zip(res.json(), patients):
        assert len(data) == 7
        assert data['id'] == pat.id
        assert data['firstname'] == pat.details.firstname
        assert data['lastname'] == pat.details.lastname
        assert data['email'] == pat.email
        assert data['phoneNumber'] == pat.phone_number
        assert data['isActive'] == True
        assert data['rdvDuration'] == pat.details.rdv_duration.total_seconds()


def test_get_patients_list(auth_client):
    doctor = DoctorFactory()
    patients = [PatientFactory(details__doctor=doctor), PatientFactory(details__doctor=doctor),
                PatientFactory(details__doctor=doctor, is_active=False)]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients"))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 3

def test_get_patient_list_ordered_by_lastname_or_firstname(auth_client):
    doctor = DoctorFactory()
    patients = [PatientFactory(details__doctor=doctor, details__firstname="Pierre", details__lastname="Rato"),
                PatientFactory(details__doctor=doctor), PatientFactory(details__doctor=doctor, details__firstname="Anne")]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?sort_by=lastname.asc")
    for data, pat in zip(res.json(), sorted(patients, key=lambda p: p.details.lastname)):
        assert data["id"] == pat.id
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?sort_by=lastname.desc,")
    for data, pat in zip(res.json(), sorted(patients, key=lambda p: p.details.lastname, reverse=True)):
        assert data["id"] == pat.id
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?sort_by=firstname.desc")
    for data, pat in zip(res.json(), sorted(patients, key=lambda p: p.details.firstname, reverse=True)):
        assert data["id"] == pat.id

def test_sorting_syntax_error(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?sort_by=lastname.asc,first.desc")
    assert res.status_code == 200
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_patients") + "?sort_by=firstname.asc,lastname.a")
    assert res.status_code == 200
