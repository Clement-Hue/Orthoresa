from datetime import datetime, timezone

from pytest_mock import MockerFixture

from app.api.main import fastapi
from app.core.email import email_service
from app.core.test_utils import DBTest, has_type_error
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.mail.models import Mail
from app.modules.user.models import UserType
from app.persistences.orm.factories import DoctorFactory, PatientFactory, RdvFactory, AbsenceFactory


def test_not_a_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).post(fastapi.url_path_for("create_rendez_vous"), json={})
    assert res.status_code == 403


def test_create_rdv(auth_client, db: DBTest):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, hour=10, minute=20, tzinfo=timezone.utc)
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(start), "end": str(end),
        "comment": "a comment", "patient": patient.id,
        "confirm": False
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 201
    assert rdv.period.start == start
    assert rdv.period.end == end
    assert rdv.comment == "a comment"
    assert rdv.patient == patient
    assert rdv.confirm == False
    assert rdv.take_by == UserType.Doctor


def test_patient_not_followed_by_doctor(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(datetime(2021, 1, 1, hour=10)), "end": str(datetime(2021, 1, 1, hour=10, minute=20)),
        "comment": "a comment", "patient": patient.id,
        "confirm": False
    })
    assert res.status_code == 403
    assert has_type_error(res, "not_owner.patient")


def test_response(auth_client, db: DBTest):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, hour=10, minute=20, tzinfo=timezone.utc)
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(start), "end": str(end),
        "comment": "a comment", "patient": patient.id,
        "confirm": False
    })
    rdv: RendezVous = db.get_last(RendezVous)
    assert res.status_code == 201
    assert res.json() == {
        "id": rdv.id,
        "start": rdv.period.start.isoformat(),
        "end": rdv.period.end.isoformat(),
        "confirm": rdv.confirm,
        "comment": rdv.comment,
        "takeBy": rdv.take_by,
        "patient": {
            "id": patient.id,
            "firstname": patient.details.firstname,
            "lastname": patient.details.lastname
        }
    }


def test_start_before_end(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(datetime(2021, 1, 1, hour=10, minute=20)),
        "end": str(datetime(2021, 1, 1, hour=10)),
        "comment": "a comment", "patient": patient.id,
        "confirm": False
    })
    assert res.status_code == 422


def test_patient_not_select(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(datetime(2021, 1, 1, hour=10)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=20)),
        "comment": "un commentaire",
        "confirm": False
    })
    assert res.status_code == 422


def test_send_confirmed_rdv_mail(auth_client, mocker: MockerFixture):
    send = mocker.patch.object(email_service, "send_and_save")
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, minute=0, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, hour=10, minute=20, tzinfo=timezone.utc)
    auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(start), "end": str(end),
        "comment": "un commentaire", "patient": patient.id,
        "confirm": True
    })
    send.assert_called_with(from_user=doctor,to_user=patient, template="confirmed_rdv_email.html", data={
        "doctor": {
            "firstname": doctor.firstname, "lastname": doctor.lastname
        },
        "patient": {
            "firstname": patient.firstname, "lastname": patient.lastname
        },
        "rdv": {"start": start}
    })


def test_not_send_email_rdv_unconfirmed(auth_client, mocker: MockerFixture):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    send = mocker.patch.object(email_service, "send_and_save")
    auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), {
        "start": str(datetime(2021, 1, 1, hour=10)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=20)),
        "comment": "", "patient": patient.id,
        "confirm": False
    })
    send.assert_not_called()


def test_overlap_rdv(auth_client):
    doctor = DoctorFactory()
    RdvFactory(
        period__start=datetime(year=2021, month=1,
                               day=1, hour=10, minute=0),
        period__end=datetime(year=2021, month=1,
                             day=1, hour=10, minute=20),
        patient__details__doctor=doctor
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "comment": "", "patient": PatientFactory(details__doctor=doctor).id,
        "confirm": False
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.rdv")


def test_overlap_abs(auth_client):
    doctor = DoctorFactory()
    AbsenceFactory(
        period__start=datetime(year=2021, month=1,
                               day=1, hour=10, minute=0),
        period__end=datetime(year=2021, month=1,
                             day=1, hour=10, minute=20),
        doctor=doctor
    )
    res = auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(datetime(2021, 1, 1, hour=9, minute=30)),
        "end": str(datetime(2021, 1, 1, hour=10, minute=10)),
        "comment": "", "patient": PatientFactory(details__doctor=doctor).id,
        "confirm": False
    })
    assert res.status_code == 400
    assert has_type_error(res, "overlap.abs")

def test_save_mail_sent(auth_client, db: DBTest):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    start = datetime(2021, 1, 1, hour=10, tzinfo=timezone.utc)
    end = datetime(2021, 1, 1, hour=10, minute=20, tzinfo=timezone.utc)
    auth_client(doctor).post(fastapi.url_path_for("create_rendez_vous"), json={
        "start": str(start), "end": str(end),
        "comment": "a comment", "patient": patient.id,
        "confirm": True
    })
    mail: Mail = db.get_last(Mail)
    assert mail.subject == f"Rendez-vous avec votre orthophoniste {doctor.firstname} {doctor.lastname}"
    assert mail.sender == doctor
    assert mail.receiver == patient
