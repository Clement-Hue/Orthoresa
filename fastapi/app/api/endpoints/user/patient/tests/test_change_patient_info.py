from datetime import timedelta

from app.api.main import fastapi
from app.core.test_utils import has_type_error, DBTest
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_forbidden_endpoint_non_doctor(auth_client):
    pat = PatientFactory()
    res = auth_client(pat).patch(fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00"
    })
    assert res.status_code == 403


def test_patient_not_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    pat = PatientFactory()
    res = auth_client(doctor).patch(fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00"
    })
    assert res.status_code == 403


def test_patient_not_exist(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).patch(fastapi.url_path_for("change_patient_info", patient_id=8), json={
        "rdvDuration": "00:15:00"
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.patient")


def test_partial_update_patient(auth_client, db: DBTest):
    doctor = DoctorFactory()
    pat = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).patch(fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00"
    })
    db.refresh(pat)
    assert res.status_code == 200
    assert pat.details[0].rdv_duration == timedelta(minutes=15)


def test_change_other_patient_info(auth_client, db: DBTest):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).patch(fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "firstname": "olivier", "lastname": "falo",
    })
    db.refresh(pat)
    assert res.status_code == 200
    assert pat.details[0].firstname == 'Olivier'
    assert pat.details[0].lastname == 'Falo'
    assert pat.details[0].rdv_duration == timedelta(minutes=30)


def test_change_patient_info_response(auth_client):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).patch(fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "firstname": "olivier", "lastname": "Falo"
    })
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 7
    assert data['id'] == pat.id
    assert data['isActive'] == pat.is_active
    assert data["firstname"] == 'Olivier'
    assert data["lastname"] == 'Falo'
    assert data["email"] == pat.email
    assert data["phoneNumber"] == pat.phone_number
    assert data["rdvDuration"] == 1800
