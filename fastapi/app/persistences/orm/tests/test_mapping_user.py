from datetime import datetime, timedelta, timezone

import pytest
from sqlalchemy.exc import InvalidRequestError
from sqlalchemy.orm import Session

from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient.models import Patient, Details
from app.persistences.orm.factories import DoctorFactory, AbsenceFactory


def test_mapping_patient(sqla_session: Session, insert_details, insert_rdv):
    pat: Patient = sqla_session.query(Patient).first()
    assert sqla_session.query(User).count() == 2
    assert sqla_session.query(Patient).count() == 1
    assert pat.firstname == 'Pierre'
    assert pat.lastname == 'Oli'
    assert pat.email == 'pierre@hotmail.fr'
    assert pat.password == 'password'
    assert pat.phone_number == "0321524585"
    assert pat.subscription_date == datetime(month=10, year=2020, day=2, tzinfo=timezone.utc)
    assert pat.rdv[0].id == 1
    assert len(pat.rdv) == 1
    assert pat.details[0].doctor.id == 1


def test_mapping_doctor(sqla_session: Session,  insert_absence
                        , insert_rdv, insert_setting
                        ):
    doctor: Doctor = sqla_session.query(Doctor).first()
    assert sqla_session.query(User).count() == 2
    assert sqla_session.query(Doctor).count() == 1
    assert doctor.firstname == 'Robert'
    assert doctor.lastname == 'Falo'
    assert doctor.email == 'robert@hotmail.fr'
    assert doctor.password == 'password'
    assert doctor.phone_number == "0321524585"
    assert doctor.subscription_date == datetime(month=10, year=2020, day=2, tzinfo=timezone.utc)
    assert len(doctor.patients) == 1
    assert doctor.patients[0].patient.id == 2
    assert len(doctor.absences) == 1
    assert doctor.absences[0].id == 1
    assert len(doctor.rdv) == 1
    assert doctor.rdv[0].id == 1
    assert doctor.setting.nb_open_week == 3


def test_mapping_patient_details(sqla_session: Session, insert_details):
    details: Details = sqla_session.query(Details).first()
    assert details.rdv_duration == timedelta(minutes=30)
    assert details.firstname == 'Robert'
    assert details.lastname == 'Savate'
    assert details.patient.id == 2
    assert details.doctor.id == 1


def test_delete_cascade_abs_doctor(sqla_session: Session):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    sqla_session.delete(doctor)
    sqla_session.commit()
    with pytest.raises(InvalidRequestError):
        sqla_session.refresh(abs)
