from datetime import datetime, timezone, timedelta, time

from freezegun import freeze_time

from app.api.main import fastapi
from app.modules.user.doctor.models import Schedule
from app.persistences.orm.factories import DoctorFactory, PatientFactory

def set_schedule_of_day(date: datetime,start: time, end: time, start_break: time, end_break: time):
    res = []
    date = date.replace(hour=start.hour, minute=start.minute)
    current_time = time(hour=date.hour, minute=date.minute)
    while current_time < end:
        if not start_break <= current_time < end_break:
            res.append(date.isoformat())
        date += timedelta(minutes=30)
        current_time = time(hour=date.hour, minute=date.minute)
    return res


def test_not_patient(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_schedules"))
    assert res.status_code == 403

@freeze_time(datetime(2022,1,1)) # samedi
def test_get_basic_schedule_list(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules"))
    assert res.status_code == 200
    schedules = []
    date = datetime(2022,1,2, hour=8, tzinfo=timezone.utc)
    while date < datetime(2022,1,8, tzinfo=timezone.utc):
        if date.weekday() != 6:
            schedules += set_schedule_of_day(date, start=time(8,0), end=time(17),
                                start_break=time(11), end_break=time(13))
        date += timedelta(days=1)
    assert res.json() == schedules

@freeze_time(datetime(2022,2,1)) # mardi
def test_get_schedule_with_deactivate_day(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1, setting__days__thursday__activate=False,
                           setting__days__wednesday=Schedule(True, start=time(10), start_break=time(15), end_break=time(16),
                                                             end=time(19)))
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules"))
    assert res.status_code == 200
    schedules = []
    date = datetime(2022,2,2, hour=8, tzinfo=timezone.utc)
    while date < datetime(2022,2,8, tzinfo=timezone.utc):
        if date.weekday() not in [6, 3]:
            if date.weekday() == 2:
                schedules += set_schedule_of_day(date, start=time(9, 0), end=time(18),
                                                 start_break=time(14), end_break=time(15))
            else:
                schedules += set_schedule_of_day(date, start=time(8,0), end=time(17),
                                                 start_break=time(11), end_break=time(13))
        date += timedelta(days=1)
    assert res.json() == schedules

@freeze_time(datetime(2022,2,1, hour=9,minute=14, tzinfo=timezone.utc)) # mardi
def test_first_schedule(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules"))
    assert res.json()[0] == datetime(2022,2,2, hour=9, minute=30, tzinfo=timezone.utc).isoformat()
