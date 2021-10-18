import pytest
from django.urls import reverse

from Ortho_panel.modules.parametre.models import ParametreOrtho
from Website.test.utils import has_field_error
from users.models import User


@pytest.mark.django_db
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


@pytest.mark.django_db
def test_invalid_password(api_client):
    res = api_client.post(reverse("ortho-registration"), {
        "nom": "Finge", "prenom": "Pierre", "numero_tel": "",
        "email": "finge@hotmail.fr", "password": "pass",
    })
    assert res.status_code == 400
    assert has_field_error(res, "password")
