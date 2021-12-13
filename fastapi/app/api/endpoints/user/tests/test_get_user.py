import pytest

from app.api.main import fastapi
from app.persistences.orm.factories import PatientFactory

@pytest.mark.django_db
def test_auth_route(client):
    res = client.get(fastapi.url_path_for("get_personal_info"))
    assert res.status_code == 401

@pytest.mark.django_db
def test_retrieve_user(auth_client):
    user = PatientFactory()
    res = auth_client(user).get(fastapi.url_path_for("get_personal_info"))
    data = res.json()
    assert res.status_code == 200
    assert len(data) == 6
    assert data['id'] == user.id
    assert data['isActive'] == user.is_active
    assert data['firstname'] == user.firstname
    assert data['lastname'] == user.lastname
    assert data['email'] == user.email
    assert data['phoneNumber'] == user.phone_number
