import pytest
from django.urls import reverse
from rest_framework_simplejwt.tokens import RefreshToken

from Ortho_panel.models import HoraireJour, ParametreOrtho
from users.admin import User
from rest_framework.test import APIClient

@pytest.fixture()
def api_client():
    return APIClient()


@pytest.fixture()
def ortho(db, api_client):
    api_client.post(reverse("ortho_registration"), {
        "prenom" : "Pierre", "nom": "Rala", "email": "pierre@hotmail.fr",
        "password": "password123!", "numero_tel": ""
    })
    ortho = User.objects.get(prenom="Pierre", nom="Rala")
    ortho.is_active = True
    ortho.save()
    return ortho

@pytest.fixture()
def ortho_client(api_client, ortho):
    token = RefreshToken.for_user(user=ortho)
    api_client.credentials(HTTP_AUTHORIZATION=f"Bearer {token.access_token}")
    return api_client


@pytest.fixture
def param():
    data = {}
    for jour in ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', "samedi"]:
        data[jour] = {
            "jour_on_off": True,
            "debut_jour": "09:00:00",
            "fin_jour": "18:00:00",
            "debut_pause_midi": "12:00:00",
            "fin_pause_midi": "14:00:00",
        }
    return data
