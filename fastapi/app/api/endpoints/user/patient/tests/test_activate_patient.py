from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.emails import email_service
from app.core.test_utils import has_type_error, DBTest
from app.modules.user.patient.models import Patient
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_forbidden_to_activate(auth_client):
    pat = PatientFactory()
    res = auth_client(pat).post(fastapi.url_path_for("activate_patient", patient_id=1))
    assert res.status_code == 403


def test_unauthenticated_to_activate(client):
    res = client.post(fastapi.url_path_for("activate_patient", patient_id=1))
    assert res.status_code == 401


def test_activating_patient(auth_client, db: DBTest):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(is_active=False, details__doctor=doctor)
    res = auth_client(doctor).post(fastapi.url_path_for("activate_patient", patient_id=pat.id))
    assert res.status_code == 204
    db.refresh(pat)
    assert pat.is_active == True


def test_send_activate_patient_email(auth_client, db: DBTest, mocker: MockerFixture):
    doctor = DoctorFactory()
    pat: Patient = PatientFactory(is_active=False, details__doctor=doctor)
    send = mocker.patch.object(email_service, "send")
    auth_client(doctor).post(fastapi.url_path_for("activate_patient", patient_id=pat.id))
    send.assert_called_with(to=pat.email, template_name="activated_patient_email.html",data={
        "doctor": {
            "firstname": doctor.firstname,
            "lastname": doctor.lastname,
        },
        "patient": {
            "firstname": pat.firstname,
            "lastname": pat.lastname
        }
    })


def test_already_activate_patient(auth_client, db: DBTest):
    doctor = DoctorFactory()
    pat = PatientFactory(is_active=True, details__doctor=doctor)
    res = auth_client(doctor).post(fastapi.url_path_for("activate_patient", patient_id=pat.id))
    assert res.status_code == 400
    assert has_type_error(res, "already.activated")


def test_patient_not_found(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("activate_patient", patient_id=1))
    assert res.status_code == 404
    assert has_type_error(res, "not_found.patient")


def test_patient_doesnt_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    pat = PatientFactory(is_active=False)
    res = auth_client(doctor).post(fastapi.url_path_for("activate_patient", patient_id=pat.id))
    assert res.status_code == 403
