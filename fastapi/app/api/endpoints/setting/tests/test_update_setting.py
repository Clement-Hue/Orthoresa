from datetime import time

import pytest

from app.api.main import fastapi
from app.core.utils import has_type_error
from conftest import SessionTest
from app.persistences.orm.factories import DoctorFactory, PatientFactory


@pytest.fixture
def setting():
    data = {"days": {}, "nbOpenWeek": 5}
    for jour in ['mon', 'tue', 'wed', 'thu', 'fri', "sat"]:
        data["days"][jour] = {
            "activate": True,
            "start": "09:00:00",
            "end": "18:00:00",
            "startBreak": "12:00:00",
            "endBreak": "14:00:00",
        }
    return data


def test_change_setting(auth_client, setting, db: SessionTest):
    doctor = DoctorFactory()
    setting["days"]['mon']['start'] = "10:00:00"
    setting["days"]['tue']['startBreak'] = "11:00:00"
    setting["days"]['sat']['activate'] = False
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    db.refresh(doctor)
    assert res.status_code == 200
    assert doctor.setting.nb_open_week == 5
    assert doctor.setting.days.monday.start == time(10, 0)
    assert doctor.setting.days.tuesday.start_break == time(11, 0)
    assert doctor.setting.days.saturday.activate == False


def test_change_setting_response(auth_client, setting):
    doctor = DoctorFactory()
    setting["days"]["sat"]["start"] = "10:00:00"
    setting["nbOpenWeek"] = 3
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    data = res.json()
    assert data["nbOpenWeek"] == 3
    for day in ['mon', 'tue', 'wed', 'thu', 'fri', "sat"]:
        assert data["days"][day]['id']
        assert data["days"][day]['activate'] == True
        if day == "sat":
            assert data["days"][day]['start'] == "10:00:00"
        else:
            assert data["days"][day]['start'] == "09:00:00"
        assert data["days"][day]['end'] == "18:00:00"
        assert data["days"][day]['startBreak'] == "12:00:00"
        assert data["days"][day]['endBreak'] == "14:00:00"


def test_wrong_time(auth_client, setting):
    doctor = DoctorFactory()
    setting["days"]['mon']['start'] = "fff"
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 422
    assert has_type_error(res, "value_error.time", "days.mon.start")


def test_error_start_after_end(auth_client, setting):
    doctor = DoctorFactory()
    setting["days"]['tue']['start'] = '15:00:00'
    setting["days"]['tue']['end'] = '05:00:00'
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 422
    assert has_type_error(res, "value_error", "days.tue")


def test_error_start_break_after_end_break(auth_client, setting):
    doctor = DoctorFactory()
    setting["days"]['thu']['startBreak'] = '10:00:00'
    setting["days"]['thu']['endBreak'] = '08:00:00'
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 422
    assert has_type_error(res, "value_error", "days.thu")


def test_error_start_break_after_start(auth_client, setting):
    doctor = DoctorFactory()
    setting["days"]['mon']['startBreak'] = '10:00:00'
    setting["days"]['mon']['start'] = '11:00:00'
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 422
    assert has_type_error(res, "value_error", "days.mon")


def test_forbidden_endpoint_for_patient(auth_client, setting):
    patient = PatientFactory()
    res = auth_client(patient).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 403


def test_error_max_nb_open_week(auth_client, setting):
    doctor = DoctorFactory()
    setting["nbOpenWeek"] = 13
    res = auth_client(doctor).put(fastapi.url_path_for("change_setting"), json=setting)
    assert res.status_code == 422
    assert has_type_error(res, "value_error.number.not_lt", "nbOpenWeek")
