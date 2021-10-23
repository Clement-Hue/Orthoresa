import pytest
from datetime import datetime

import pytz
from django.urls import reverse
from freezegun import freeze_time
from rest_framework_simplejwt.tokens import RefreshToken, AccessToken

from Ortho_panel.modules.event.rendez_vous.factories import RdvFactory
from Website.test.utils import has_code_error
from users.factories import OrthoFactory, PatientFactory


@pytest.mark.django_db
def test_get_tokens_praticien(api_client):
    password = "MyPass123!"
    user = OrthoFactory(email="pierre@hotmail.fr", password=password)
    res = api_client.post(reverse("auth-list"), {
        "email": user.email, "password": password
    })
    user.refresh_from_db()
    assert res.status_code == 200
    assert user.last_login is not None
    assert RefreshToken(res.data['refresh'])
    assert AccessToken(res.data['access'])
    assert res.data['is_ortho'] == True
    assert res.data["notifications"] == {'nb_newRdv': 0, 'nb_newPatient': 0}

@pytest.mark.django_db
@freeze_time("2021-10-08")
def test_get_notifications(api_client):
    password = "MyPass123!"
    ortho = OrthoFactory(email="pierre@hotmail.fr", password=password)
    PatientFactory(details__ortho=ortho, is_active=False)
    RdvFactory(patient__details__ortho=ortho, confirme=False, debut=datetime(2021, 10, 10, hour=9, tzinfo=pytz.UTC))
    RdvFactory(patient__details__ortho=ortho, confirme=False, debut=datetime(2021,10,10, hour=10, tzinfo=pytz.UTC))
    RdvFactory(patient__details__ortho=ortho, confirme=False, debut=datetime(2021,10,1, tzinfo=pytz.UTC))
    res = api_client.post(reverse("auth-list"), {
        "email": ortho.email, "password": password
    })
    assert res.status_code == 200
    assert res.data["notifications"] == {'nb_newRdv': 2, 'nb_newPatient': 1}

@pytest.mark.django_db
def test_get_tokens_patient(api_client):
    password = "MyPass123!"
    user = PatientFactory(email="pierre@hotmail.fr", password=password)
    res = api_client.post(reverse("auth-list"), {
        "email": user.email, "password": password
    })
    assert res.status_code == 200
    assert RefreshToken(res.data['refresh'])
    assert AccessToken(res.data['access'])
    assert res.data['is_ortho'] == False

@pytest.mark.django_db
def test_wrong_password(api_client):
    user = OrthoFactory(email="pierre@hotmail.fr", password="pass1234!")
    res = api_client.post(reverse("auth-list"), {
        "email": user.email, "password": "pass"
    })
    assert res.status_code == 401
    assert has_code_error(res, "no_active_account")

@pytest.mark.django_db
def test_wrong_email(api_client):
    password = "MyPass123!"
    OrthoFactory(email="pierre@hotmail.fr", password=password)
    res = api_client.post(reverse("auth-list"), {
        "email": "jc@hotmail.fr", "password": password
    })
    assert res.status_code == 401
    assert has_code_error(res, "no_active_account")

@pytest.mark.django_db
def test_compte_pas_actif(api_client):
    password = "MyPass123!"
    user = OrthoFactory(email="pierre@hotmail.fr", password=password, is_active=False)
    res = api_client.post(reverse("auth-list"), {
        "email": user.email, "password": password
    })
    assert res.status_code == 401
    assert has_code_error(res, "no_active_account")

@pytest.mark.django_db
def test_total_attempt(api_client):
    password = "MyPass123!"
    user = OrthoFactory(email="pierre@hotmail.fr", password=password)
    for i in range(7):
        api_client.post(reverse("auth-list"), {
            "email": user.email, "password": "fff"
        })
    res = api_client.post(reverse("auth-list"), {
        "email": user.email, "password": password
    })
    assert res.status_code == 403
