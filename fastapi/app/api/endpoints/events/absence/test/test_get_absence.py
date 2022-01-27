from datetime import datetime

from app.api.main import fastapi
from app.modules.events.absence.models import Absence
from app.persistences.orm.factories import DoctorFactory, AbsenceFactory, PatientFactory


def test_forbidden_if_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_absence", absence_id=1))
    assert res.status_code == 403


def test_forbidden_if_non_owner(auth_client):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_absence", absence_id=abs.id))
    assert res.status_code == 403


def test_absence_not_found(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_absence", absence_id=1))
    assert res.status_code == 404


def test_get_absence(auth_client):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory(doctor=doctor)
    res = auth_client(doctor).get(fastapi.url_path_for("get_absence", absence_id=abs.id))
    data = res.json()
    assert res.status_code == 200
    assert data["id"]
    assert datetime.strptime(data['start'], "%Y-%m-%dT%H:%M:%S") == abs.period.start
    assert datetime.strptime(data['end'], "%Y-%m-%dT%H:%M:%S") == abs.period.end
    assert data["reason"] == abs.reason
