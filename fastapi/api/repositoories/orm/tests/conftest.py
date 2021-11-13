import pytest
from datetime import datetime, timedelta, time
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


@pytest.fixture
def insert_schedule(db: Session):
    def insert(id):
        db.execute("INSERT INTO horaire (id, jour_on_off, debut_jour, fin_jour, debut_pause_midi ,"
                   f"fin_pause_midi) VALUES ({id}, True,'{time(hour=9)}', '{time(hour=17)}', '{time(hour=12)}',"
                   f"'{time(hour=14)}') ")
    return insert


@pytest.fixture
def insert_setting(db: Session,insert_ortho, insert_schedule):
    for i in range(1,7):
        insert_schedule(i)
    db.execute("INSERT INTO parametre (nb_semaine_ouverte_rdv, ortho_id, lundi_id,"
               "mardi_id, mercredi_id, jeudi_id, vendredi_id, samedi_id) VALUES ("
               "3, 1, 1,2,3,4,5,6)")
