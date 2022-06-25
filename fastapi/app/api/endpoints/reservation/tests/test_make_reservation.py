from datetime import timedelta, datetime, timezone

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.api.sockets import sio
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.persistences.orm.factories import PatientFactory, DoctorFactory, RdvFactory, AbsenceFactory


def test_not_patient(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(datetime(2021, 1, 1, hour=10)),
        "doctor": 1
    })
    assert res.status_code == 403


def test_make_reservation(auth_client, db: DBTest):
    rdv_duration = timedelta(minutes=45)
    doctor = DoctorFactory()
    patient = PatientFactory(details__rdv_duration=rdv_duration,
                             details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(start),
        "doctor": doctor.id
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 201
    assert rdv.period.start == start
    assert rdv.period.end == start + rdv_duration
    assert rdv.comment == ""
    assert rdv.confirm is False
    assert rdv.take_by == UserType.Patient
    assert rdv.doctor == doctor

def test_not_doctor_of_the_patient(auth_client, db: DBTest):
    doctor = DoctorFactory()
    patient = PatientFactory()
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(start),
        "doctor": doctor.id
    })
    assert res.status_code == 403
    assert has_type_error(res, "not_owner.doctor")

def test_make_reservation_response(auth_client, db: DBTest):
    rdv_duration = timedelta(minutes=15)
    patient = PatientFactory(details__rdv_duration=rdv_duration)
    start = datetime(2021, 1, 1, hour=10)
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(start),
        "doctor": patient.details[0].doctor.id
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 201
    assert res.json() == {
        "id": rdv.id, "start": start.strftime("%Y-%m-%dT%H:%M:%S"),
        "end": (start + rdv_duration).strftime("%Y-%m-%dT%H:%M:%S"),
        "confirm": False, "takeBy": UserType.Patient
    }


def test_overlap_rdv(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    RdvFactory(
        period__start=datetime(year=2021, month=1,
                               day=1, hour=10, minute=0),
        period__end=datetime(year=2021, month=1,
                             day=1, hour=10, minute=20),
        doctor=doctor
    )
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(datetime(year=2021, month=1, day=1, hour=10, minute=10)),
        "doctor": doctor.id
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.rdv")


def test_overlap_abs(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    AbsenceFactory(
        period__start=datetime(year=2021, month=1,
                               day=1, hour=10, minute=0),
        period__end=datetime(year=2021, month=1,
                             day=1, hour=10, minute=20),
        doctor=doctor
    )
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(datetime(year=2021, month=1, day=1, hour=10, minute=10)),
        "doctor": doctor.id
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.abs")


def test_make_reservation_notification(auth_client, db: DBTest, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    emit = mocker.patch.object(sio, "emit")
    res = auth_client(patient).post(fastapi.url_path_for("make_reservation"), json={
        "start": str(start),
        "doctor": doctor.id
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 201
    assert emit.call_args.args[0] == "new_rdv"
    assert emit.call_args.args[1] == {
        "id": rdv.id, "start": start.isoformat(),
        "end": (start + patient.get_doctor_details(doctor).rdv_duration).isoformat(),
        "confirm": False, "takeBy": UserType.Patient,
        "comment": "",
        "patient": {
            "id": patient.id,
            "firstname": patient.get_doctor_details(doctor).firstname,
            "lastname": patient.get_doctor_details(doctor).lastname
        }
    }
    assert emit.call_args.kwargs["room"] == doctor.id
