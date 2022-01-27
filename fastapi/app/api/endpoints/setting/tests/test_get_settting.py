from app.api.main import fastapi
from app.persistences.orm.factories import DoctorFactory, PatientFactory


def test_forbidden_endpoint_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_settings"))
    assert res.status_code == 403


def test_get_settings(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_settings"))
    data = res.json()
    assert res.status_code == 200
    assert data["nbOpenWeek"] == 3
    for day in ['mon', 'tue', 'wed', 'thu', 'fri', "sat"]:
        assert data["days"][day]['id']
        assert data["days"][day]['activate'] == True
        assert data["days"][day]['start'] == "09:00:00"
        assert data["days"][day]['end'] == "18:00:00"
        assert data["days"][day]['startBreak'] == "12:00:00"
        assert data["days"][day]['endBreak'] == "14:00:00"
