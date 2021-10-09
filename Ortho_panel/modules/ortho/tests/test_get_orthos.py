import pytest
from django.urls import reverse

from users.factories import OrthoFactory


@pytest.mark.django_db
def test_get_list_ortho(api_client):
    ortho_list = [OrthoFactory(), OrthoFactory(), OrthoFactory()]
    res = api_client.get(reverse("ortho-list"))
    assert res.status_code == 200
    for i in range(len(res.data)):
        assert res.data[i]['id'] == ortho_list[i].id
        assert res.data[i]['nom'] == ortho_list[i].nom
        assert res.data[i]['prenom'] == ortho_list[i].prenom
        assert res.data[i]['email'] == ortho_list[i].email
        assert res.data[i]['numero_tel'] == ortho_list[i].numero_tel
