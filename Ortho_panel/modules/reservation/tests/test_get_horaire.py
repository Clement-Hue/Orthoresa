import pytest
from datetime import datetime

import pytz
from django.urls import reverse
from freezegun import freeze_time

from Ortho_panel.modules.rendez_vous.factories import RdvFactory
from Ortho_panel.modules.rendez_vous.models import RendezVous


@pytest.mark.django_db
@freeze_time("2021-01-08")
def test_get_horaire(patient1_ortho1, patient1_ortho1_client):
    res = patient1_ortho1_client.get(reverse("heure_disponible", args=[
        2021,1,11 #lundi
    ]))
    assert res.status_code == 200
    assert res.data == ['09:00:00', '09:30:00', '10:00:00', '10:30:00',
                        '11:00:00', '11:30:00', '14:00:00', '14:30:00',
                        '15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00', '17:30:00']

@pytest.mark.django_db
@freeze_time("2021-01-08")
def test_get_horaire_avec_autre_rdv(patient1_ortho1, patient1_ortho1_client, ortho_1):
    RdvFactory(debut=datetime(2021, 1, 11, 9, 15, tzinfo=pytz.UTC), duration=45,
                     patient__details__ortho=ortho_1)
    res = patient1_ortho1_client.get(reverse("heure_disponible", args=[
        2021,1,11 #lundi
    ]))
    assert res.status_code == 200
    #assert res.data == ['10:00:00', '10:30:00',
                        #'11:00:00', '11:30:00', '14:00:00', '14:30:00',
                        #'15:00:00', '15:30:00', '16:00:00', '16:30:00', '17:00:00', '17:30:00']

