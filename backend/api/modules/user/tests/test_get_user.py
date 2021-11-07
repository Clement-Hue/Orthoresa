import pytest
from django.urls import reverse

from api.modules.user.factories import UserFactory


def test_password(ortho_1):
    assert ortho_1.check_password("password123!") is True


@pytest.mark.django_db
def test_retrieve_user(client_factory):
    user = UserFactory()
    res = client_factory(user).get(reverse("user-detail", args=['me']))
    assert res.status_code == 200
    assert res.data['prenom'] == user.prenom
    assert res.data['nom'] == user.nom
    assert res.data['email'] == user.email
    assert res.data['numero_tel'] == user.numero_tel
