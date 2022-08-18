from datetime import datetime, time

import pytest
from sqlalchemy.orm import Session


@pytest.fixture
def insert_patient(sqla_session: Session):
    patient_id = 2
    sqla_session.execute("INSERT INTO user (id, nom, prenom, email, password,"
                         "is_doctor, is_active, is_admin, numero_tel, date_inscription, reception_mail) VALUES"
                         f" ({patient_id},'Oli', 'Pierre', 'pierre@hotmail.fr',"
                         f"'password',False,True,False, '0321524585', '{datetime(month=10, year=2020, day=2)}', True )")
    return patient_id


@pytest.fixture
def insert_doctor(sqla_session: Session):
    doctor_id = 1
    sqla_session.execute("INSERT INTO user (id, nom, prenom, email, password,"
                         "is_doctor, is_active, is_admin, numero_tel, date_inscription, reception_mail) VALUES"
                         f" ({doctor_id}, 'Falo', 'Robert', 'robert@hotmail.fr',"
                         f"'password',True,True,False, '0321524585', '{datetime(month=10, year=2020, day=2)}', True )")
    return doctor_id



@pytest.fixture
def insert_rdv(sqla_session: Session, insert_doctor, insert_patient, insert_details):
    start = datetime(day=1, month=10, year=2020, hour=9)
    end = datetime(day=1, month=10, year=2020, hour=10)
    sqla_session.execute("INSERT INTO rendez_vous (id, debut, fin, commentaire, confirme, "
                         "pris_par, patient_id, doctor_id) VALUES "
                         f"(1,'{start}', '{end}', 'a comment',True, 'Doctor', {insert_patient},"
                         f"{insert_doctor})")
    return {'start': start, 'end': end}


@pytest.fixture
def insert_absence(sqla_session: Session, insert_doctor):
    start = datetime(day=1, month=10, year=2020, hour=9)
    end = datetime(day=1, month=10, year=2020, hour=10)
    sqla_session.execute("INSERT INTO absence (id, debut, fin, raison, doctor_id) VALUES "
                         f"(1,'{start}', '{end}', 'raison', {insert_doctor})")
    return {'start': start, 'end': end}


@pytest.fixture
def insert_details(sqla_session: Session, insert_doctor, insert_patient):
    sqla_session.execute("INSERT INTO patient_details (prenom, nom , rdv_duration, doctor_id, patient_id) VALUES"
                         f"('Robert', 'Savate','1800000000', {insert_doctor}, {insert_patient})")


@pytest.fixture
def insert_schedule(sqla_session: Session):
    def insert(id):
        sqla_session.execute("INSERT INTO horaire (id, jour_on_off, debut_jour, fin_jour, debut_pause_midi ,"
                             f"fin_pause_midi) VALUES ({id}, True,'{time(hour=9)}', '{time(hour=17)}', '{time(hour=12)}',"
                             f"'{time(hour=14)}') ")

    return insert


@pytest.fixture
def insert_setting(sqla_session: Session, insert_doctor, insert_schedule):
    for i in range(1, 7):
        insert_schedule(i)
    sqla_session.execute("INSERT INTO parametre (nb_semaine_ouverte_rdv, doctor_id, lundi_id,"
                         "mardi_id, mercredi_id, jeudi_id, vendredi_id, samedi_id) VALUES ("
                         f"3, {insert_doctor}, 1,2,3,4,5,6)")

@pytest.fixture
def insert_mail(sqla_session: Session, insert_doctor, insert_patient):
    sqla_session.execute("INSERT INTO email(subject, message, sender_id, receiver_id) VALUES ("
                         f"'Nouveau rendez-vous', 'message',{insert_doctor}, {insert_patient})")