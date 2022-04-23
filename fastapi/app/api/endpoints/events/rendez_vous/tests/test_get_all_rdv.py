from datetime import datetime
from typing import List

import pytest

from app.api.main import fastapi
from app.modules.events.models import Period
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.persistences.orm.factories import RdvFactory, PatientFactory, DoctorFactory


@pytest.fixture()
def list_rdv_doctor():
    def inner(doctor):
        RdvFactory()
        return [
            RdvFactory(period=Period(start=datetime(year=2021, month=1,
                                                    day=1, hour=10, minute=0),
                                     end=datetime(year=2021, month=1,
                                                  day=1, hour=10, minute=20)),
                       patient=PatientFactory(details__doctor=doctor),
                       take_by=UserType.Patient
                       ),
            RdvFactory(period=Period(start=datetime(year=2021, month=1,
                                                    day=1, hour=10, minute=20),
                                     end=datetime(year=2021, month=1,
                                                  day=1, hour=10, minute=50)),
                       comment="un commentaire", patient=PatientFactory(details__doctor=doctor),
                       confirm=True
                       ),
            # commence avant le 1er janvier 2021 et finis après
            RdvFactory(period=Period(start=datetime(year=2020, month=12,
                                                    day=30, hour=10, minute=20),
                                     end=datetime(year=2021, month=1,
                                                  day=1, hour=8, minute=50)
                                     ),
                       patient=PatientFactory(details__doctor=doctor)
                       ),
            # commmence avant le 10 finis après
            RdvFactory(period=Period(start=datetime(year=2021, month=1,
                                                    day=9, hour=10, minute=20),
                                     end=datetime(year=2021, month=1,
                                                  day=11, hour=10, minute=50)
                                     ),
                       patient=PatientFactory(details__doctor=doctor)
                       ),
            RdvFactory(period=Period(
                start=datetime(year=2021, month=1,
                               day=20, hour=14, minute=0),
                end=datetime(year=2021, month=1,
                             day=20, hour=14, minute=20),
            ),
                patient=PatientFactory(details__doctor=doctor)
            ),
        ]

    return inner


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_all_rendez_vous"))
    assert res.status_code == 401


def test_not_doctor(auth_client):
    patient = PatientFactory()
    res = auth_client(patient).get(fastapi.url_path_for("get_all_rendez_vous"))
    assert res.status_code == 403


def test_get_all_rdv_of_doctor(auth_client, list_rdv_doctor):
    doctor = DoctorFactory()
    list_rdv: List[RendezVous] = list_rdv_doctor(doctor)
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_rendez_vous"))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 5
    for i in range(len(data)):
        assert len(data[i]) == 7
        assert data[i]['id'] == list_rdv[i].id
        assert data[i]['start'] == list_rdv[i].period.start.isoformat()
        assert data[i]['end'] == list_rdv[i].period.end.isoformat()
        assert data[i]['comment'] == list_rdv[i].comment
        assert data[i]['confirm'] == list_rdv[i].confirm
        assert data[i]['takeBy'] == list_rdv[i].take_by
        assert data[i]['patient']['id'] == list_rdv[i].patient.id
        assert data[i]['patient']['firstname'] == list_rdv[i].patient.details.firstname
        assert data[i]['patient']['lastname'] == list_rdv[i].patient.details.lastname


def test_get_all_rdv_of_doctor_with_born(auth_client, list_rdv_doctor):
    doctor = DoctorFactory()
    list_rdv_doctor(doctor)
    start = datetime(2021, 1, 1)
    end = datetime(2021, 1, 10)
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_rendez_vous")
                                  + f"?start={start.strftime('%Y-%m-%d %H:%M')}&end={end.strftime('%Y-%m-%d %H:%M')}")
    assert len(res.json()) == 4


def test_get_all_rdv_of_a_patient(auth_client):
    doctor = DoctorFactory()
    patient = PatientFactory(details__doctor=doctor)
    RdvFactory(patient__details__doctor=doctor)
    list_rdv = [RdvFactory(patient=patient), RdvFactory(patient=patient)]
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_rendez_vous")
                                  + f"?patient={patient.id}")
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 2
    for i in range(len(data)):
        assert list_rdv[i].id == data[i]['id']
