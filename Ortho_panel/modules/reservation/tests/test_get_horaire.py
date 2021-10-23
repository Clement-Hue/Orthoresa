import pytest
from datetime import datetime

import pytz
from django.urls import reverse
from freezegun import freeze_time

from Ortho_panel.modules.event.absence.factories import AbsenceFactory
from Ortho_panel.modules.event.rendez_vous.factories import RdvFactory


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire(patient1_ortho1, patient1_ortho1_client):
    res = patient1_ortho1_client.get(reverse("reservation-hours-available", args=[
        2021,10,11 #lundi
    ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                        '09:00:00', '09:30:00', '12:00:00', '12:30:00',
                        '13:00:00', '13:30:00', '14:00:00', '14:30:00', '15:00:00', '15:30:00']
    # param : 7h - 10h -12h - 16h en utc

@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_avec_autre_rdv(patient1_ortho1, patient1_ortho1_client, ortho_1):
    RdvFactory(debut=datetime(2021, 10, 11, 9, 15, tzinfo=pytz.UTC), duration=45,
                     patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(reverse("reservation-hours-available", args=[
        2021,10,11 #lundi
    ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                        '12:00:00', '12:30:00',
                        '13:00:00', '13:30:00', '14:00:00', '14:30:00', '15:00:00', '15:30:00']

@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_with_rdv_and_abs(patient1_ortho1, patient1_ortho1_client, ortho_1):
    AbsenceFactory(debut=datetime(2021,10,11, 7,45 ,tzinfo=pytz.UTC), fin=datetime(2021,10,11, 8,15, tzinfo=pytz.UTC),
                   ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 7, 0, tzinfo=pytz.UTC), duration=30,
               patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(reverse("reservation-hours-available", args=[
        2021,10,11 #lundi
    ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['08:15:00', '08:45:00',
                        '09:15:00',  '12:00:00', '12:30:00',
                        '13:00:00', '13:30:00', '14:00:00', '14:30:00', '15:00:00', '15:30:00']

@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_with_several_events(patient1_ortho1, patient1_ortho1_client, ortho_1):
    AbsenceFactory(debut=datetime(2021,10,11, 13,45 ,tzinfo=pytz.UTC), fin=datetime(2021,10,11, 15,15, tzinfo=pytz.UTC),
                   ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 7, 0, tzinfo=pytz.UTC), duration=30,
               patient__details__ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 8, 0, tzinfo=pytz.UTC), duration=45,
               patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(reverse("reservation-hours-available", args=[
        2021,10,11 #lundi
    ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:30:00',  '08:45:00', '09:15:00', '12:00:00', '12:30:00',
                        '13:00:00',  '15:15:00']
