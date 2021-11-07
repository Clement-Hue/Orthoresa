from datetime import datetime, timedelta

import pytest
import pytz
from django.urls import reverse
from freezegun import freeze_time

from api.modules.event.absence.factories import AbsenceFactory
from api.modules.event.rendez_vous.factories import RdvFactory
from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.factories import PatientFactory


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire(patient1_ortho1, patient1_ortho1_client):
    res = patient1_ortho1_client.get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                                 '09:00:00', '09:30:00', '12:00:00', '12:30:00',
                                 '13:00:00', '13:30:00', '14:00:00', '14:30:00',
                                 '15:00:00', '15:30:00']
    # param : 7h - 10h -12h - 16h en utc


@pytest.mark.django_db
@freeze_time("2021-10-10 09:11:00")
def test_get_horaire_veille(patient1_ortho1, patient1_ortho1_client):
    res = patient1_ortho1_client.get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['09:30:00', '12:00:00', '12:30:00',
                                 '13:00:00', '13:30:00', '14:00:00', '14:30:00',
                                 '15:00:00', '15:30:00']


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_rdv_duration_dffirent(ortho_1, client_factory):
    patient = PatientFactory(details__rdv_duration=timedelta(minutes=45),
                             details__ortho=ortho_1)
    res = client_factory(patient).get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                                 '09:00:00', '12:00:00', '12:30:00',
                                 '13:00:00', '13:30:00', '14:00:00', '14:30:00',
                                 '15:00:00']


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_avec_autre_rdv(patient1_ortho1, patient1_ortho1_client,
                                    ortho_1):
    RdvFactory(debut=datetime(2021, 10, 11, 9, 15, tzinfo=pytz.UTC),
               duration=45,
               patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                                 '12:00:00', '12:30:00',
                                 '13:00:00', '13:30:00', '14:00:00', '14:30:00',
                                 '15:00:00', '15:30:00']


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_with_rdv_and_abs(patient1_ortho1, patient1_ortho1_client,
                                      ortho_1):
    AbsenceFactory(debut=datetime(2021, 10, 11, 7, 45, tzinfo=pytz.UTC),
                   fin=datetime(2021, 10, 11, 8, 15, tzinfo=pytz.UTC),
                   ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 7, 0, tzinfo=pytz.UTC), duration=30,
               patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['08:15:00', '08:45:00',
                                 '09:15:00', '12:00:00', '12:30:00',
                                 '13:00:00', '13:30:00', '14:00:00', '14:30:00',
                                 '15:00:00', '15:30:00']


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_with_several_events(patient1_ortho1,
                                         patient1_ortho1_client, ortho_1):
    AbsenceFactory(debut=datetime(2021, 10, 11, 13, 45, tzinfo=pytz.UTC),
                   fin=datetime(2021, 10, 11, 15, 15, tzinfo=pytz.UTC),
                   ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 7, 0, tzinfo=pytz.UTC), duration=30,
               patient__details__ortho=ortho_1)
    RdvFactory(debut=datetime(2021, 10, 11, 8, 0, tzinfo=pytz.UTC), duration=45,
               patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:30:00', '08:45:00', '09:15:00', '12:00:00',
                                 '12:30:00',
                                 '13:00:00', '15:15:00']


@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_horaire_sans_pause(client_factory):
    ortho = OrthoFactory(parametre__lundi__debut_pause_midi="15:00",
                         parametre__lundi__fin_pause_midi="15:00",
                         parametre__lundi__fin_jour="15:00")  # 13h en utc
    patient = PatientFactory(details__ortho=ortho)
    res = client_factory(patient).get(
        reverse("reservation-hours-available", args=[
            2021, 10, 11  # lundi
        ]))
    assert res.status_code == 200
    assert res.data["hours"] == ['07:00:00', '07:30:00', '08:00:00', '08:30:00',
                                 '09:00:00', '09:30:00', '10:00:00', '10:30:00',
                                 '11:00:00', '11:30:00', '12:00:00', '12:30:00']
