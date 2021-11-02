import pytest
from django.urls import reverse

from api.modules.ortho.factories import OrthoFactory
from api.modules.patient.factories import PatientFactory


@pytest.mark.django_db
def test_get_list_ortho(api_client):
    ortho = OrthoFactory()
    user_list = [ortho, OrthoFactory(), OrthoFactory(),
                 PatientFactory(details__ortho=ortho),
                 OrthoFactory(is_active=False)]
    res = api_client.get(reverse("ortho-list"))
    assert res.status_code == 200
    assert len(res.data) == 3
    for i in range(len(res.data)):
        assert res.data[i]['id'] == user_list[i].id
        assert res.data[i]['nom'] == user_list[i].nom
        assert res.data[i]['prenom'] == user_list[i].prenom
        assert res.data[i]['email'] == user_list[i].email
        assert res.data[i]['numero_tel'] == user_list[i].numero_tel
