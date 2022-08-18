from freezegun import freeze_time
from datetime import datetime, timezone
from app.api.main import fastapi
from app.core.tokens import token_factory, RefreshToken, AccessToken
from app.core.test_utils import has_type_error
from app.modules.user.password_service import pwd_context
from app.persistence.orm.factories import DoctorFactory


@freeze_time(datetime(2022, 1, 5, hour=10, minute=5))
def test_login(client):
    email = "pierre@hotmail.fr"
    password = 'pass'
    user = DoctorFactory(email=email, password=pwd_context.hash(password))
    res = client.post(fastapi.url_path_for("get_tokens"), json={
        "email": email, "password": password
    })
    data = res.json()
    access = token_factory(data["access"])
    refresh = token_factory(data["refresh"])
    assert res.status_code == 200
    assert isinstance(refresh, RefreshToken)
    assert isinstance(access, AccessToken)
    assert access.payload['sub'] == user.id
    assert refresh.payload['sub'] == user.id
    assert user.last_login == datetime(2022, 1, 5, hour=10, minute=5, tzinfo=timezone.utc)


def test_login_unknown_user(client):
    res = client.post(fastapi.url_path_for("get_tokens"), json={
        "email": "pierre@hotmail.fr", "password": "pass"
    })
    assert res.status_code == 401
    assert has_type_error(res, "unknown.email")


def test_login_invalid_password(client):
    email = "pierre@hotmail.fr"
    password = pwd_context.hash('pass')
    DoctorFactory(email=email, password=password)
    res = client.post(fastapi.url_path_for("get_tokens"), json={
        "email": email, "password": "wrong_password"
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.password")


def test_not_active_user(client):
    email = "pierre@hotmail.fr"
    password = 'pass'
    DoctorFactory(email=email, password=pwd_context.hash(password), is_active=False)
    res = client.post(fastapi.url_path_for("get_tokens"), json={
        "email": email, "password": password
    })
    assert res.status_code == 401
    assert has_type_error(res, "not_actif.account")
