from datetime import datetime, timezone, timedelta, time
from itertools import chain

from freezegun import freeze_time

from app.api.main import fastapi
from app.core.test_utils import  has_type_error
from app.modules.user.doctor.models import Schedule
from app.persistences.orm.factories import DoctorFactory, PatientFactory, RdvFactory, AbsenceFactory


def test_not_patient(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_schedules", doctor_id=1))
    assert res.status_code == 403

def test_not_doctor_of_the_patient(auth_client):
    patient = PatientFactory()
    doctor = DoctorFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    assert res.status_code == 403
    assert has_type_error(res, "not_owner.doctor")

@freeze_time(datetime(2022, 1, 1))  # samedi
def test_get_basic_schedule_list(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    assert res.status_code == 200
    schedules = []
    date = datetime(2022, 1, 2, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 8, tzinfo=timezone.utc):
        if date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 1))  # samedi
def test_with_no_break(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1, setting__days__monday__start_break=time(12, 45),
                           setting__days__monday__end_break=time(12, 45))
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    assert res.status_code == 200
    schedules = []
    date = datetime(2022, 1, 2, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 8, tzinfo=timezone.utc):
        if date.weekday() not in [0, 6]:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        elif date.weekday() == 0:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          range(7)] + [(date.replace(hour=11, minute=45) + timedelta(minutes=30 * i)).isoformat() for i
                                       in range(10)]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 2, 1))  # mardi
def test_get_schedule_with_deactivate_day(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1, setting__days__thursday__activate=False,
                           setting__days__wednesday=Schedule(True, start=time(10), start_break=time(15),
                                                             end_break=time(16),
                                                             end=time(19)))
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    assert res.status_code == 200
    schedules = []
    date = datetime(2022, 2, 2, tzinfo=timezone.utc)
    while date <= datetime(2022, 2, 8, tzinfo=timezone.utc):
        if date.weekday() not in [6, 3]:
            if date.weekday() == 2:
                schedules += [(date.replace(hour=9) + timedelta(minutes=30 * i)).isoformat() for i in
                              chain(range(10), range(12, 18))]
            else:
                schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                              chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 2, 1, hour=9, minute=14, tzinfo=timezone.utc))  # mardi
def test_first_schedule(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    assert res.json()[0] == datetime(2022, 2, 2, hour=9, minute=30, tzinfo=timezone.utc).isoformat()


@freeze_time(datetime(2022, 1, 5))
def test_rdv_duration_taking_in_account(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor, details__rdv_duration=timedelta(minutes=45))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(5), range(10, 17))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 5))
def test_with_events(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    RdvFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=9, minute=15, tzinfo=timezone.utc))
    AbsenceFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=13, tzinfo=timezone.utc))
    AbsenceFactory(period__start=datetime(2022, 1, 7, hour=15, tzinfo=timezone.utc))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date == datetime(2022, 1, 7, tzinfo=timezone.utc):
            schedules += [date.replace(hour=8).isoformat(), date.replace(hour=8, minute=30).isoformat(),
                          date.replace(hour=9, minute=45).isoformat(), date.replace(hour=10, minute=15).isoformat(),
                          date.replace(hour=13, minute=30).isoformat(), date.replace(hour=14).isoformat(),
                          date.replace(hour=14, minute=30).isoformat(), date.replace(hour=15).isoformat(),
                          date.replace(hour=15, minute=30).isoformat(), date.replace(hour=16).isoformat(),
                          date.replace(hour=16, minute=30).isoformat()]
        elif date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 5))
def test_with_2_event_in_a_row(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    RdvFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=9, minute=15, tzinfo=timezone.utc))
    AbsenceFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=8, minute=30, tzinfo=timezone.utc))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date == datetime(2022, 1, 7, tzinfo=timezone.utc):
            schedules += [date.replace(hour=8).isoformat(),
                          date.replace(hour=9, minute=45).isoformat(), date.replace(hour=10, minute=15).isoformat(),
                          date.replace(hour=13).isoformat(),
                          date.replace(hour=13, minute=30).isoformat(), date.replace(hour=14).isoformat(),
                          date.replace(hour=14, minute=30).isoformat(), date.replace(hour=15).isoformat(),
                          date.replace(hour=15, minute=30).isoformat(), date.replace(hour=16).isoformat(),
                          date.replace(hour=16, minute=30).isoformat()]
        elif date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 5))
def test_with_2_event_in_a_row_reversed(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    RdvFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=8, minute=30, tzinfo=timezone.utc))
    AbsenceFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=9, minute=15, tzinfo=timezone.utc))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date == datetime(2022, 1, 7, tzinfo=timezone.utc):
            schedules += [date.replace(hour=8).isoformat(),
                          date.replace(hour=9, minute=45).isoformat(), date.replace(hour=10, minute=15).isoformat(),
                          date.replace(hour=13).isoformat(),
                          date.replace(hour=13, minute=30).isoformat(), date.replace(hour=14).isoformat(),
                          date.replace(hour=14, minute=30).isoformat(), date.replace(hour=15).isoformat(),
                          date.replace(hour=15, minute=30).isoformat(), date.replace(hour=16).isoformat(),
                          date.replace(hour=16, minute=30).isoformat()]
        elif date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 5))
def test_with_event_around_break(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1)
    patient = PatientFactory(details__doctor=doctor)
    AbsenceFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=10, minute=45, tzinfo=timezone.utc))
    AbsenceFactory(doctor=doctor, period__start=datetime(2022, 1, 7, hour=12, minute=45, tzinfo=timezone.utc))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date == datetime(2022, 1, 7, tzinfo=timezone.utc):
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          range(5)] + [(date.replace(hour=13, minute=15) + timedelta(minutes=30 * i)).isoformat() for i
                                       in range(7)]
        elif date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules


@freeze_time(datetime(2022, 1, 5))  # mercredi
def test_end_break(auth_client):
    doctor = DoctorFactory(setting__nb_open_week=1, setting__days__monday__start_break=time(12, 10),
                           setting__days__monday__end_break=time(12, 20))
    patient = PatientFactory(details__doctor=doctor, details__rdv_duration=timedelta(minutes=10))
    res = auth_client(patient).get(fastapi.url_path_for("get_schedules", doctor_id=doctor.id))
    schedules = []
    date = datetime(2022, 1, 6, tzinfo=timezone.utc)
    while date <= datetime(2022, 1, 12, tzinfo=timezone.utc):
        if date.weekday() == 0:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          range(7)]
            schedules += [(date.replace(hour=11, minute=20) + timedelta(minutes=30 * i)).isoformat() for i in
                          range(12)]
        elif date.weekday() != 6:
            schedules += [(date.replace(hour=8) + timedelta(minutes=30 * i)).isoformat() for i in
                          chain(range(6), range(10, 18))]
        date += timedelta(days=1)
    assert res.json() == schedules
