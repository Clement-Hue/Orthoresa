from datetime import timedelta, datetime
from typing import List

from app.api.main import fastapi
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.absence.models import Absence
from app.persistences.orm.factories import DoctorFactory, AbsenceFactory, PatientFactory, RdvFactory


def test_forbidden_for_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("renew_absence", absence_id=1), json={
        "times": 3
    })
    assert res.status_code == 403


def test_not_found_absence(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("renew_absence", absence_id=1), json={
        "times": 3
    })
    assert res.status_code == 404


def test_absence_doesnt_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("renew_absence", absence_id=abs.id), json={
        "times": 3
    })
    assert res.status_code == 403


def test_renew_abs(auth_client, db: DBTest):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory(doctor=doctor)
    res = auth_client(doctor).post(fastapi.url_path_for("renew_absence", absence_id=abs.id), json={
        "times": 3
    })
    data = res.json()
    assert res.status_code == 201
    absences: List[Absence] = list(filter(lambda a: a.id != abs.id, db.get_all(Absence)))
    assert len(absences) == 3
    assert len(data) == 3
    for i in range(len(absences)):
        assert absences[i].period.start == abs.period.start + timedelta(days=7 * (i + 1))
        assert absences[i].period.end == abs.period.end + timedelta(days=7 * (i + 1))
        assert absences[i].reason == abs.reason
        assert datetime.strptime(data[i]['start'], "%Y-%m-%dT%H:%M:%S") \
               == abs.period.start + timedelta(days=7 * (i + 1))
        assert datetime.strptime(data[i]['end'], "%Y-%m-%dT%H:%M:%S") \
               == abs.period.end + timedelta(days=7 * (i + 1))
        assert data[i]['reason'] == abs.reason
        assert data[i]['id']

def test_overlap_another_event(auth_client, db: DBTest):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory(doctor=doctor, period__start=datetime(2021,1,1))
    overlapped_abs = AbsenceFactory(doctor=doctor, period__start=datetime(2021,1,8))
    res = auth_client(doctor).post(fastapi.url_path_for("renew_absence", absence_id=abs.id), json={
        "times": 3
    })
    assert res.status_code == 400
    assert has_type_error(res, type="overlap.abs")
