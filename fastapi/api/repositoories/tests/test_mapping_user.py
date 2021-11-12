from sqlalchemy.orm import Session
from datetime import datetime

from api.models.absence import Absence
from api.models.user import Patient, Ortho, User


def test_mapping_patient(db: Session, insert_patient, insert_rdv):
    pat: Patient = db.query(Patient).first()
    assert db.query(Ortho).first() == None
    assert db.query(User).count() == 1
    assert pat.firstname == 'Pierre'
    assert pat.lastname == 'Oli'
    assert pat.email == 'pierre@hotmail.fr'
    assert pat.password == 'password'
    assert pat.phone_number == '0321524585'
    assert pat.subscription_date == datetime(month=10, year=2020, day=2)
    assert pat.rdv[0].id == 1
    assert len(pat.rdv) == 1

def test_mapping_ortho(db: Session, insert_ortho, insert_absence ):
    ortho: Ortho = db.query(Ortho).first()
    assert db.query(Patient).first() == None
    assert db.query(User).count() == 1
    assert ortho.firstname == 'Pierre'
    assert ortho.lastname == 'Oli'
    assert ortho.email == 'pierre@hotmail.fr'
    assert ortho.password == 'password'
    assert ortho.phone_number == '0321524585'
    assert ortho.subscription_date == datetime(month=10, year=2020, day=2)
    assert ortho.absences[0].id == 1
    assert len(ortho.absences) == 1

