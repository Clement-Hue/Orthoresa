from phonenumbers import PhoneNumber
from sqlalchemy.orm import Session
from datetime import datetime, timedelta

from app.modules.user.models import User
from app.modules import Doctor
from app.modules.patient import Patient, Details
from app.persistences.orm.factories import DetailsFactory


def test_mapping_patient(db: Session, insert_patient,insert_ortho, insert_details, insert_rdv):
    pat: Patient = db.query(Patient).first()
    assert db.query(User).count() == 2
    assert db.query(Patient).count() == 1
    assert pat.firstname == 'Pierre'
    assert pat.lastname == 'Oli'
    assert pat.email == 'pierre@hotmail.fr'
    assert pat.password == 'password'
    assert isinstance(pat.phone_number, PhoneNumber)
    assert pat.phone_number.national_number == 321524585
    assert pat.subscription_date == datetime(month=10, year=2020, day=2)
    assert pat.rdv[0].id == 1
    assert len(pat.rdv) == 1
    assert pat.details.doctor.id == 1

def test_mapping_ortho(db: Session, insert_ortho, insert_patient,insert_details, insert_absence
                       , insert_rdv, insert_setting
                       ):
    ortho: Doctor = db.query(Doctor).first()
    assert db.query(User).count() == 2
    assert db.query(Doctor).count() == 1
    assert ortho.firstname == 'Robert'
    assert ortho.lastname == 'Falo'
    assert ortho.email == 'robert@hotmail.fr'
    assert ortho.password == 'password'
    assert ortho.phone_number.national_number == 321524585
    assert ortho.subscription_date == datetime(month=10, year=2020, day=2)
    assert len(ortho.patients) == 1
    assert ortho.patients[0].patient.id == 2
    assert len(ortho.absences) == 1
    assert ortho.absences[0].id == 1
    assert len(ortho.rdv) == 1
    assert ortho.rdv[0].id == 1
    assert ortho.setting.open_week == 3


def test_mapping_patient_details(db: Session,insert_ortho,insert_patient, insert_details):
    details: Details = db.query(Details).first()
    assert details.rdv_duration == timedelta(minutes=30)
    assert details.pseudo == 'Robert Savate'
    assert details.patient.id == 2
    assert details.doctor.id == 1

def test_save_patient_detail(db: Session):
    details = DetailsFactory()
    db.commit()
    assert details.rdv_duration == timedelta(minutes=30)
