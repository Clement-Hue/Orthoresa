from datetime import timedelta

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.email import email_service
from app.core.test_utils import DBTest
from app.modules.user import password_service
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_create_patient(auth_client, db: DBTest, mocker: MockerFixture):
    password = "password123!"
    doctor = DoctorFactory()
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
    assert pat.is_active is True
    assert pat.email == "pierre@hotmail.fr"
    assert pat.details.pseudo == "Emmanuel Pierre"
    assert pat.details.rdv_duration == timedelta(minutes=30)

def test_semd_created_patient_mail(auth_client,db: DBTest, mocker: MockerFixture):
    password = "password123!"
    doctor = DoctorFactory()
    send = mocker.patch.object(email_service, "send")
    mocker.patch.object(password_service, "generate_password", return_value=password)
    auth_client(doctor).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    pat: Patient = db.get_last(Patient)
    send.assert_called_with(to=pat.email, template="created_patient_email.html",data={
        "doctor": {
            "firstname": doctor.firstname,
            "lastname": doctor.lastname
        },
        "patient": {
            "firstname": pat.firstname,
            "lastname": pat.lastname,
            "email": pat.email
        },
        "password": password
    })


def test_create_patient_response(auth_client, db):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    data = res.json()
    pat = db.get_last(Patient)
    assert res.status_code == 201
    assert data == {
        "lastname": "Pierre", "firstname": "Emmanuel", "phoneNumber": "",
        "email": "pierre@hotmail.fr", "rdvDuration": 1800,
        "pseudo": "Emmanuel Pierre", "id": pat.id, "isActive": True
    }


def test_forbidden_endpoint_for_patient(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("create_patient"), json={
        "lastname": "Pierre", "firstname": "Emmanuel", "phone_number": "",
        "email": "pierre@hotmail.fr"
    })
    assert res.status_code == 403
