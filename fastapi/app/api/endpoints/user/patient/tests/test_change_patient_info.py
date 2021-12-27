from app.api.main import fastapi
from app.core.utils import TestSession, has_type_error
from app.modules.user import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory
from datetime import timedelta

def test_forbidden_endpoint_non_doctor(auth_client):
    pat = PatientFactory()
    res = auth_client(pat).patch( fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00", "pseudo": "titi"
    })
    assert res.status_code == 403

def test_patient_not_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    pat = PatientFactory()
    res = auth_client(doctor).patch( fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00", "pseudo": "titi"
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.patient")

def test_patient_not_exist(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).patch( fastapi.url_path_for("change_patient_info", patient_id=8), json={
        "rdvDuration": "00:15:00", "pseudo": "titi"
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.patient")

def test_partial_update_patient(auth_client, db: TestSession):
    doctor = DoctorFactory()
    pat = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).patch( fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "rdvDuration": "00:15:00", "pseudo": "titi"
    })
    db.refresh(pat)
    assert res.status_code == 200
    assert pat.details.rdv_duration == timedelta(minutes=15)
    assert pat.details.pseudo == "titi"

def test_change_other_patient_info(auth_client, db: TestSession):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(details__doctor=doctor)
    pseudo = pat.details.pseudo
    res = auth_client(doctor).patch( fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "firstname": "olivier", "lastname": "Falo", "email": "olivier@hotmail.fr",
        "phoneNumber": ""
    })
    db.refresh(pat)
    assert res.status_code == 200
    assert pat.firstname == 'Olivier'
    assert pat.lastname == 'Falo'
    assert pat.email == "olivier@hotmail.fr"
    assert pat.phone_number == ""
    assert pat.details.rdv_duration == timedelta(minutes=30)
    assert pat.details.pseudo == pseudo


def test_change_patient_info_response(auth_client):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(details__doctor=doctor)
    pseudo = pat.details.pseudo
    res = auth_client(doctor).patch( fastapi.url_path_for("change_patient_info", patient_id=pat.id), json={
        "firstname": "olivier", "lastname": "Falo", "email": "olivier@hotmail.fr",
        "phoneNumber": ""
    })
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 8
    assert data['id'] == pat.id
    assert data['isActive'] == pat.is_active
    assert data["firstname"] == 'Olivier'
    assert data["lastname"] == 'Falo'
    assert data["email"] == "olivier@hotmail.fr"
    assert data["phoneNumber"] == ""
    assert data["rdvDuration"] == 1800
    assert data["pseudo"] == pseudo
