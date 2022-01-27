from datetime import timedelta

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.emails import email_service
from app.core.utils import TestSession
from app.modules.user import password_service
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_create_patient(auth_client, db: TestSession, mocker: MockerFixture):
    password = "password123!"
    doctor = DoctorFactory()
    send = mocker.patch.object(email_service, "send")
    mocker.patch.object(password_service, "generate_password", return_value=password)
    res = auth_client(doctor).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    pat: Patient = db.get_last(Patient)
    assert res.status_code == 201
    assert pat.verify_password(password) is True
    assert pat.lastname == "Pierre"
    assert pat.firstname == "Emmanuel"
    assert pat.phone_number == ""
    assert pat.email == "pierre@hotmail.fr"
    assert pat.details.pseudo == "Emmanuel Pierre"
    assert pat.details.rdv_duration == timedelta(minutes=30)
    assert send.call_args.kwargs['to'] == pat.email
    assert send.call_args.kwargs['template_name'] == "created_patient_email.html"


def test_create_patient_response(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    data = res.json()
    assert res.status_code == 201
    assert data['lastname'] == "Pierre"
    assert data['firstname'] == "Emmanuel"
    assert data['phoneNumber'] == ""
    assert data['email'] == "pierre@hotmail.fr"
    assert data['rdvDuration'] == 1800
    assert data['pseudo'] == "Emmanuel Pierre"


def test_forbidden_endpoint_for_patient(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    assert res.status_code == 403
