import pytest
from datetime import datetime

import pytz
from django.urls import reverse

from api.modules.parametre.models import ParametreOrtho
from Website.test.utils import has_field_error
from api.modules.user.models import User
from freezegun import freeze_time


@pytest.mark.django_db
@freeze_time("2021-01-01")
def test_register_ortho(api_client):
    res = api_client.post(reverse("ortho-registration"), {
        "nom": "finge", "prenom": "pierre", "numero_tel": "",
        "email": "finge@hotmail.fr", "password": "password123!",
    })
    assert res.status_code == 201
    user = User.objects.last()
    param = ParametreOrtho.objects.get(pk=user.id)
    assert param is not None
    assert user.prenom == "Pierre"
    assert user.nom == "Finge"
    assert user.email == "finge@hotmail.fr"
    assert user.is_ortho is True
    assert user.date_inscription == datetime(2021, 1, 1, tzinfo=pytz.UTC)


@pytest.mark.django_db
def test_invalid_password(api_client):
    res = api_client.post(reverse("ortho-registration"), {
        "nom": "Finge", "prenom": "Pierre", "numero_tel": "",
        "email": "finge@hotmail.fr", "password": "pass",
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")
