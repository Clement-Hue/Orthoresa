from datetime import datetime, timedelta

import pytest
from sqlalchemy.exc import InvalidRequestError
from sqlalchemy.orm import Session

from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient.models import Patient, Details
from app.persistences.orm.factories import DetailsFactory, DoctorFactory, AbsenceFactory


def test_mapping_patient(sqla_session: Session, insert_patient, insert_ortho, insert_details, insert_rdv):
    pat: Patient = sqla_session.query(Patient).first()
    assert sqla_session.query(User).count() == 2
    assert sqla_session.query(Patient).count() == 1
    assert pat.firstname == 'Pierre'
    assert pat.lastname == 'Oli'
    assert pat.email == 'pierre@hotmail.fr'
    assert pat.password == 'password'
    assert pat.phone_number == "0321524585"
    assert pat.subscription_date == datetime(month=10, year=2020, day=2)
    assert pat.rdv[0].id == 1
    assert len(pat.rdv) == 1
    assert pat.details.doctor.id == 1


def test_mapping_ortho(sqla_session: Session, insert_ortho, insert_patient, insert_details, insert_absence
                       , insert_rdv, insert_setting
                       ):
    ortho: Doctor = sqla_session.query(Doctor).first()
    assert sqla_session.query(User).count() == 2
    assert sqla_session.query(Doctor).count() == 1
    assert ortho.firstname == 'Robert'
    assert ortho.lastname == 'Falo'
    assert ortho.email == 'robert@hotmail.fr'
    assert ortho.password == 'password'
    assert ortho.phone_number == "0321524585"
    assert ortho.subscription_date == datetime(month=10, year=2020, day=2)
    assert len(ortho.patients) == 1
    assert ortho.patients[0].patient.id == 2
    assert len(ortho.absences) == 1
    assert ortho.absences[0].id == 1
    assert len(ortho.rdv) == 1
    assert ortho.rdv[0].id == 1
    assert ortho.setting.nb_open_week == 3


def test_mapping_patient_details(sqla_session: Session, insert_ortho, insert_patient, insert_details):
    details: Details = sqla_session.query(Details).first()
    assert details.rdv_duration == timedelta(minutes=30)
    assert details.pseudo == 'Robert Savate'
    assert details.patient.id == 2
    assert details.doctor.id == 1


def test_duration_type(sqla_session: Session):
    details = DetailsFactory()
    assert details.rdv_duration == timedelta(minutes=30)


def test_delete_cascade_abs_doctor(sqla_session: Session):
    doctor = DoctorFactory()
    abs = AbsenceFactory(doctor=doctor)
    sqla_session.delete(doctor)
    sqla_session.commit()
    with pytest.raises(InvalidRequestError):
        sqla_session.refresh(abs)
