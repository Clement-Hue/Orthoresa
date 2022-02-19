from typing import List

import pytest
from datetime import datetime

from app.api.main import fastapi
from app.modules.events.rendez_vous.models import RendezVous
from app.modules.user.models import UserType
from app.persistences.orm.factories import DoctorFactory, RdvFactory, PatientFactory


@pytest.fixture()
def list_reservations():
    def inner(patient):
        RdvFactory()
        return [
            RdvFactory(period__start=datetime(year=2021, month=1,
                                                    day=1, hour=10, minute=0),
                                     period__end=datetime(year=2021, month=1,
                                                  day=1, hour=10, minute=20),
                       patient=patient,
                       take_by=UserType.Patient
                       ),
            RdvFactory(period__start=datetime(year=2021, month=1,
                                                    day=1, hour=10, minute=20),
                                     period__end=datetime(year=2021, month=1,
                                                  day=1, hour=10, minute=50),
                       comment="un commentaire", patient=patient,
                       confirm=True
                       ),
            RdvFactory(period__start=datetime(year=2020, month=12,
                                                    day=30, hour=10, minute=20),
                                     period__end=datetime(year=2021, month=1,
                                                  day=1, hour=8, minute=50),
                       patient=patient ),
        ]
    return inner


def test_unauthenticated(client):
    res = client.get(fastapi.url_path_for("get_all_reservations"))
    assert res.status_code == 401

def test_not_patient(auth_client):
    doctor = DoctorFactory()
    res = auth_client(doctor).get(fastapi.url_path_for("get_all_reservations"))
    assert res.status_code == 403

def test_get_all_reservations(auth_client, list_reservations):
    patient = PatientFactory()
    reservations: List[RendezVous] = list_reservations(patient)
    res = auth_client(patient).get(fastapi.url_path_for("get_all_reservations"))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 3
    for i in range(len(data)):
        assert data[i] == {
            "id": reservations[i].id,
            "start": reservations[i].period.start.strftime(
            "%Y-%m-%dT%H:%M:%S"),
            "end": reservations[i].period.end.strftime(
            "%Y-%m-%dT%H:%M:%S"),
            "confirm": reservations[i].confirm,
            "takeBy": reservations[i].take_by
        }

def test_get_all_reservations_between_date(auth_client, list_reservations):
    patient = PatientFactory()
    list_reservations(patient)
    start = datetime(year=2021, month=1,day=1, hour=10, minute=0)
    end = datetime(year=2021, month=1,day=10, hour=10, minute=0)
    res = auth_client(patient).get(fastapi.url_path_for("get_all_reservations")
                                  + f"?start={start.strftime('%Y-%m-%d %H:%M')}&end={end.strftime('%Y-%m-%d %H:%M')}")
    assert res.status_code == 200
    assert len(res.json()) == 2
