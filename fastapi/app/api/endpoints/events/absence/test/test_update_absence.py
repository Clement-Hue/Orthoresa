from datetime import datetime, timezone

from app.api.main import fastapi
from app.core.test_utils import has_type_error, DBTest
from app.core.unit_of_work import uow
from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.persistences.orm.factories import AbsenceFactory, DoctorFactory, RdvFactory, PatientFactory


def test_forbidden_for_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).put(fastapi.url_path_for("update_absence", absence_id=1))
    assert res.status_code == 403


def test_error_absence_not_exists(auth_client):
    doctor = DoctorFactory()
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=1), json={
        "start": str(start), "end": str(end),
        "reason": "vacance",
    })
    assert res.status_code == 404
    assert has_type_error(res, "not_found.abs")


def test_error_absence_not_belong_to_doctor(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory()
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": str(end),
        "reason": "vacance",
    })
    assert res.status_code == 403


def test_update_abs(auth_client, db: DBTest):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory(doctor=doctor)
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50, tzinfo=timezone.utc)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10, tzinfo=timezone.utc)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": str(end),
        "reason": "vacance",
    })
    db.refresh(abs)
    assert res.status_code == 200
    assert abs.period.start == start
    assert abs.period.end == end
    assert abs.reason == "vacance"
    assert res.json() == {
        "id": abs.id,
        "start": abs.period.start.isoformat(),
        "end": abs.period.end.isoformat(),
        "reason": abs.reason
    }


def test_update_abs_no_overlap(auth_client, db: DBTest):
    doctor = DoctorFactory()
    abs: Absence = AbsenceFactory(doctor=doctor, period=Period(
        start=datetime(2021, 1, 1, 10), end=datetime(2021, 1, 1, 11), ))
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": str(end),
        "reason": "",
    })
    assert res.status_code == 200


def test_invalid_date(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": "fff",
        "reason": "vacance",
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.datetime", "end")


def test_reason_too_long(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    start = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    end = datetime(year=2021, month=1, day=1, hour=10, minute=10)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": str(end),
        "reason": "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff" \
                  "ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error.any_str.max_length", "reason")


def test_overlap_rdv(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    RdvFactory(period=Period(
        start=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0),
        end=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20)
    ),
        doctor=doctor
    )
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": "2021-02-01T09:30", "end": "2021-02-01T10:10",
        "reason": ""
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.rdv")


def test_overlap_abs(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    AbsenceFactory(period=Period(
        start=datetime(year=2021, month=2,
                       day=1, hour=10, minute=0),
        end=datetime(year=2021, month=2,
                     day=1, hour=10, minute=20)
    ),
        doctor=doctor
    )
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": "2021-02-01T09:30", "end": "2021-02-01T10:10",
        "reason": ""
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.abs")


def test_error_start_after_end(auth_client):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    start = datetime(year=2021, month=1, day=1, hour=10, minute=10)
    end = datetime(year=2021, month=1, day=1, hour=9, minute=50)
    res = auth_client(doctor).put(fastapi.url_path_for("update_absence", absence_id=abs.id), json={
        "start": str(start), "end": str(end),
        "reason": "vacance",
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error")
