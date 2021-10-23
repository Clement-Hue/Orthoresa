import pytest
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken

from Website.test.utils import has_code_error
from users.factories import OrthoFactory, PatientFactory


@pytest.mark.django_db
def test_verify_refresh_token_ortho(api_client):
    user = OrthoFactory()
    refresh = RefreshToken.for_user(user)
    res = api_client.post(reverse("auth-verify"), {
        "token": str(refresh)
    })
    assert res.status_code == 200
    assert RefreshToken(res.data["refresh"])
    assert res.data["is_ortho"] == True
    assert res.data["notifications"] == {'nb_newRdv': 0, 'nb_newPatient': 0}

@pytest.mark.django_db
def test_verify_refresh_token_patient(api_client):
    user = PatientFactory()
    refresh = RefreshToken.for_user(user)
    res = api_client.post(reverse("auth-verify"), {
        "token": str(refresh)
    })
    assert res.status_code == 200
    assert RefreshToken(res.data["refresh"])
    assert res.data["is_ortho"] == False

@pytest.mark.django_db
def test_wrong_refresh_token(api_client):
    PatientFactory()
    res = api_client.post(reverse("auth-verify"), {
        "token": "fff"
    })
    assert res.status_code == 401
    assert has_code_error(res, "token_not_valid")
