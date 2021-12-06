from app.api.main import fastapi
from app.core.tokens import token_factory, RefreshToken, AccessToken
from app.core.utils import has_type_error
from app.persistences.orm.factories import DoctorFactory


def test_login(client):
    email = "pierre@hotmail.fr"
    password = 'pass'
    DoctorFactory(email=email, password=password)
    res = client.post(fastapi.url_path_for("login"), json={
        "email": email, "password": password
    })
    data = res.json()
    assert res.status_code == 200
    assert isinstance(token_factory(data["refresh"]), RefreshToken)
    assert isinstance(token_factory(data["access"]), AccessToken)

def test_login_unknown_user(client):
    res = client.post(fastapi.url_path_for("login"), json={
        "email": "pierre@hotmail.fr", "password": "pass"
    })
    assert res.status_code == 401
    assert has_type_error(res, "unknown.email")

def test_login_invalid_password(client):
    email = "pierre@hotmail.fr"
    password = 'pass'
    DoctorFactory(email=email, password=password)
    res = client.post(fastapi.url_path_for("login"), json={
        "email": email, "password": "wrong_password"
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.password")
