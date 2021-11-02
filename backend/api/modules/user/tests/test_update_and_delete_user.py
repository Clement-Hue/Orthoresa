import pytest
from django.urls import reverse

from api.modules.user.factories import UserFactory
from api.modules.user.models import User


@pytest.mark.django_db
def test_update_user(ortho1_client, ortho_1, django_assert_num_queries):
    with django_assert_num_queries(4):
        res = ortho1_client.put(reverse("user-detail", args=['me']), {
            "prenom": "gérard", "nom": "falo", "email": "falo@hotmail.fr",
            "numero_tel": ""
        })
    ortho_1.refresh_from_db()
    assert res.status_code == 200
    assert ortho_1.prenom == "Gérard"
    assert ortho_1.nom == "Falo"
    assert ortho_1.email == "falo@hotmail.fr"


@pytest.mark.django_db
def test_update_user_reponse(ortho1_client):
    res = ortho1_client.put(reverse("user-detail", args=['me']), {
        "prenom": "Pierre", "nom": "Falo", "email": "falo@hotmail.fr",
        "numero_tel": "0321548796"
    })
    assert res.data['prenom'] == "Pierre"
    assert res.data['nom'] == "Falo"
    assert res.data['email'] == "falo@hotmail.fr"
    assert res.data['numero_tel'] == "0321548796"


@pytest.mark.django_db
def test_non_auth(api_client):
    res = api_client.put(reverse("user-detail", args=['me']), {
        "prenom": "Pierre", "nom": "Falo", "email": "falo@hotmail.fr",
        "numero_tel": "0321548796"
    })
    assert res.status_code == 401


@pytest.mark.django_db
def test_non_owner(ortho_1, client_factory):
    user = UserFactory()
    res = client_factory(user).put(
        reverse("user-detail", args=[ortho_1.id]), {
            "prenom": "Pierre", "nom": "Falo", "email": "falo@hotmail.fr",
            "numero_tel": "0321548796"
        }
    )
    assert res.status_code == 403


@pytest.mark.django_db
def test_supprime_compte(client_factory):
    user = UserFactory()
    res = client_factory(user).delete(
        reverse("user-detail", args=["me"])
    )
    with pytest.raises(User.DoesNotExist):
        user.refresh_from_db()
    assert res.status_code == 204
