from app.api.main import fastapi
from app.core.utils import TestSession
from app.modules.events.absence.models import Absence
from app.persistences.orm.factories import PatientFactory, AbsenceFactory, DoctorFactory


def test_forbidden_for_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).delete(fastapi.url_path_for("delete_absence", absence_id=1))
    assert res.status_code == 403


def test_delete_absence(auth_client, db: TestSession):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_absence", absence_id=abs.id))
    assert res.status_code == 204
    assert db.get(Absence, abs.id) is None


def test_abs_doesnt_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory()
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_absence", absence_id=abs.id))
    assert res.status_code == 403


def test_abs_doesnt_exist(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).delete(fastapi.url_path_for("delete_absence", absence_id=1))
    assert res.status_code == 404
