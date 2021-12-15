from datetime import datetime

from app.api.main import fastapi
from app.core.utils import TestSession, has_type_error
from app.modules.events import RendezVous, Period
from app.modules.user import User, UserType
from app.persistences.orm.factories import DoctorFactory, PatientFactory, RdvFactory


def test_unauthenticated_change_info(client):
    res = client.put(fastapi.url_path_for("change_personal_info"))
    assert res.status_code == 401

def test_change_info(auth_client, db: TestSession):
    user = DoctorFactory(email="falo@hotmail.fr")
    res = auth_client(user).put(fastapi.url_path_for("change_personal_info"),
                                json={"firstname": "gérard", "lastname": "falo", "email": "falo@hotmail.fr",
                                      "phone_number": ""
                                      })
    db.refresh(user)
    assert res.status_code == 200
    assert user.firstname == "Gérard"
    assert user.lastname == "Falo"
    assert user.email == "falo@hotmail.fr"


def test_change_info_response(auth_client, db: TestSession):
    user = DoctorFactory()
    res = auth_client(user).put(fastapi.url_path_for("change_personal_info"),
                                json={"firstname": "jack", "lastname": "prado", "email": "jack@hotmail.fr",
                                      "phone_number": ""
                                      })
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 6
    assert data['id'] == user.id
    assert data['firstname'] == "Jack"
    assert data['lastname'] == "Prado"
    assert data['email'] == "jack@hotmail.fr"
    assert data['phoneNumber'] == ""
    assert data['isActive'] == True


def test_email_already_exists(auth_client):
    DoctorFactory( email="falo@hotmail.fr" )
    user = DoctorFactory()
    res = auth_client(user).put(fastapi.url_path_for("change_personal_info"),
                                json={"firstname": "gérard", "lastname": "falo", "email": "falo@hotmail.fr",
                                      "phone_number": ""
                                      })
    assert res.status_code == 400
    assert has_type_error(res, "already_exist.email")

def test_unauthenticated_delete_account(client):
    res = client.delete( fastapi.url_path_for("delete_account") )
    assert res.status_code == 401

def test_delete_patient_account(auth_client, db: TestSession):
    patient = PatientFactory()
    res = auth_client(patient).delete( fastapi.url_path_for("delete_account") )
    assert db.get(User, patient.id) is None
    assert res.status_code == 204

def test_delete_doctor(auth_client, db: TestSession):
    doctor = DoctorFactory()
    res = auth_client(doctor).delete( fastapi.url_path_for("delete_account") )
    assert db.get(User, doctor.id) is None
    assert res.status_code == 204
