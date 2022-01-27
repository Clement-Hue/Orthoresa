from datetime import datetime

import pytest
import pytz

from app.api.main import fastapi
from app.modules.events.models import Period
from app.persistences.orm.factories import DoctorFactory, AbsenceFactory, PatientFactory


@pytest.fixture()
def list_abs():
    def inner(doctor):
        return [AbsenceFactory(period=Period(
            start=datetime(year=2020, month=12,
                           day=31, hour=10, minute=0, tzinfo=pytz.UTC),
            end=datetime(year=2021, month=1,
                         day=1, hour=10, minute=20, tzinfo=pytz.UTC),
        ),
            doctor=doctor
        ), AbsenceFactory(period=Period(
            start=datetime(year=2021, month=1,
                           day=1, hour=10, minute=20, tzinfo=pytz.UTC),
            end=datetime(year=2021, month=1,
                         day=1, hour=10, minute=50, tzinfo=pytz.UTC),
        ),
            reason='empéchement', doctor=doctor
        ), AbsenceFactory(period=Period(
            start=datetime(year=2021, month=1,
                           day=9, hour=10, minute=20, tzinfo=pytz.UTC),
            end=datetime(year=2021, month=1,
                         day=11, hour=8, tzinfo=pytz.UTC),
        ),
            doctor=doctor
        ),
            AbsenceFactory(period=Period(
                start=datetime(year=2020, month=11,
                               day=10, hour=10, minute=20, tzinfo=pytz.UTC),
                end=datetime(year=2020, month=11,
                             day=10, hour=11, tzinfo=pytz.UTC),
            ),
                doctor=doctor
            )]

    return inner


def test_forbidden_for_non_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for('get_all_absences'))
    assert res.status_code == 403


def test_get_absences(auth_client, list_abs):
    doctor = DoctorFactory()
    list_abs = list_abs(doctor)
    res = auth_client(doctor).get(fastapi.url_path_for('get_all_absences'))
    datas = res.json()
    assert res.status_code == 200
    assert len(datas) == 4


def test_get_abs_with_limit(auth_client, list_abs):
    doctor = DoctorFactory()
    list_abs = list_abs(doctor)
    start = datetime(2021, 1, 1, tzinfo=pytz.UTC)
    end = datetime(2021, 1, 10, tzinfo=pytz.UTC)
    res = auth_client(doctor).get(fastapi.url_path_for('get_all_absences') + \
                                  f"?start={start.strftime('%Y-%m-%d %H:%M')}&end={end.strftime('%Y-%m-%d %H:%M')}")
    datas = res.json()
    assert res.status_code == 200
    assert len(datas) == 3
    for data, abs in zip(datas, list_abs):
        assert data['id'] == abs.id
        assert data['start'] == abs.period.start.strftime("%Y-%m-%dT%H:%M:%S")
        assert data['end'] == abs.period.end.strftime("%Y-%m-%dT%H:%M:%S")
        assert data['reason'] == abs.reason
