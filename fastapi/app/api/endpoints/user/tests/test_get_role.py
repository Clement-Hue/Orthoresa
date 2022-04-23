from app.api.main import fastapi
from app.persistences.orm.factories import PatientFactory, DoctorFactory


def test_auth_route(client):
    res = client.get(fastapi.url_path_for("get_role"))
    assert res.status_code == 401


def test_patient_role(auth_client):
    user = PatientFactory()
    res = auth_client(user).get(fastapi.url_path_for("get_role"))
    assert res.status_code == 200
    assert res.json()["role"] == "Patient"


def test_doctor_role(auth_client):
    user = DoctorFactory()
    res = auth_client(user).get(fastapi.url_path_for("get_role"))
    assert res.status_code == 200
    assert res.json()["role"] == "Doctor"
