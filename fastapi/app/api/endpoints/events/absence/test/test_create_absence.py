from datetime import datetime, timezone

import pytz

from app.api.main import fastapi
from app.core.test_utils import has_type_error, DBTest
from app.modules.events.absence.models import Absence
from app.modules.events.models import Period
from app.persistences.orm.factories import DoctorFactory, RdvFactory, AbsenceFactory, PatientFactory


def test_forbidden_if_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("create_absence"))
    assert res.status_code == 403


def test_create_abs(auth_client, db: DBTest):
    doctor = DoctorFactory()
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, hour=10, minute=20, tzinfo=timezone.utc)
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(start), "end": str(end),
        "reason": "vacance", "doctor": doctor.id
    })
    abs: Absence = db.get_last(Absence)
    data = res.json()
    assert res.status_code == 201
    assert len(db.get_all(Absence)) == 1
    assert abs.period.start == start
    assert abs.period.end == end
    assert abs.reason == "vacance"
    assert data == {
        "id": abs.id,
        "start": abs.period.start.isoformat(),
        "end": abs.period.end.isoformat(),
        "reason": abs.reason
    }


def test_create_abs_with_existing_one(auth_client, db: DBTest):
    doctor = DoctorFactory()
    _ = AbsenceFactory(doctor=doctor, period__start=datetime(2020, 1, 1))
    start = datetime(2021, 1, 1, hour=10)
    end = datetime(2021, 1, 1, hour=10, minute=20)
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(start), "end": str(end),
        "reason": "", "doctor": doctor.id
    })
    assert res.status_code == 201


def test_overlap_rdv(auth_client):
    doctor = DoctorFactory()
    RdvFactory(period=Period(
        start=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0),
        end=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20)
    ),
        patient__details__doctor=doctor
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "reason": "vacance", "doctor": doctor.id
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.rdv")


def test_overlap_abs(auth_client):
    doctor = DoctorFactory()
    AbsenceFactory(period=Period(
        start=datetime(year=2021, month=1,
                       day=1, hour=9, minute=0),
        end=datetime(year=2021, month=1,
                     day=1, hour=10, minute=0)
    ),
        doctor=doctor
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "reason": "vacance", "doctor": doctor.id
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.abs")


def test_no_overlap_other_doctor_absence(auth_client):
    doctor = DoctorFactory()
    AbsenceFactory(period=Period(
        start=datetime(year=2021, month=1,
                       day=1, hour=9, minute=0),
        end=datetime(year=2021, month=1,
                     day=1, hour=10, minute=0)
    ),
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "reason": "vacance", "doctor": doctor.id
    })
    assert res.status_code == 201


def test_no_overlap_other_doctor_rdv(auth_client):
    doctor = DoctorFactory()
    RdvFactory(period=Period(
        start=datetime(year=2021, month=1,
                       day=1, hour=10, minute=0),
        end=datetime(year=2021, month=1,
                     day=1, hour=10, minute=20)
    ),
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "reason": "vacance", "doctor": doctor.id
    })
    assert res.status_code == 201


def test_start_after_end(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("create_absence"), json={
        "start": str(datetime(2021, 1, 1, hour=10, minute=10, tzinfo=pytz.UTC)),
        "end": str(datetime(2021, 1, 1, hour=9, minute=30, tzinfo=pytz.UTC)),
        "reason": "vacance", "doctor": doctor.id
    })
    assert res.status_code == 422
    assert has_type_error(res, "value_error")
