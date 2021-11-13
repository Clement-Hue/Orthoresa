import pytest
from datetime import datetime, timedelta
from sqlalchemy.orm import Session


@pytest.fixture
def insert_patient(db: Session):
    db.execute("INSERT INTO user (id, nom, prenom, email, password,"
               "is_ortho, is_active, is_admin, numero_tel, date_inscription, reception_mail) VALUES"
               " (2,'Oli', 'Pierre', 'pierre@hotmail.fr',"
               f"'password',False,True,False, '0321524585', '{datetime(month=10, year=2020, day=2)}', True )")

@pytest.fixture
def insert_ortho(db: Session):
    db.execute("INSERT INTO user (id, nom, prenom, email, password,"
               "is_ortho, is_active, is_admin, numero_tel, date_inscription, reception_mail) VALUES"
               " (1, 'Falo', 'Robert', 'robert@hotmail.fr',"
               f"'password',True,True,False, '0321524585', '{datetime(month=10, year=2020, day=2)}', True )")


@pytest.fixture
def insert_rdv(db: Session):
    start = datetime(day=1, month=10, year=2020, hour=9)
    end = datetime(day=1, month=10, year=2020, hour=10)
    db.execute("INSERT INTO rendez_vous (id, debut, fin, commentaire, confirme, "
               "pris_par, patient_id) VALUES "
               f"(1,'{start}', '{end}', 'a comment',True, 'Ortho', 2)")
    return {'start':start, 'end': end}

@pytest.fixture
def insert_absence(db: Session):
    start = datetime(day=1, month=10, year=2020, hour=9)
    end = datetime(day=1, month=10, year=2020, hour=10)
    db.execute("INSERT INTO absence (id, debut, fin, raison, ortho_id) VALUES "
               f"(1,'{start}', '{end}', 'raison', 1)")
    return {'start':start, 'end': end}

@pytest.fixture
def insert_details(db: Session):
    db.execute("INSERT INTO patient_details (pseudo, rdv_duration, ortho_id, patient_id) VALUES"
               f"('Robert Savate','{timedelta(minutes=30).total_seconds()}', 1, 2)")
