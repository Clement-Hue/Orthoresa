from app.api.main import fastapi
from app.core.tokens import token_factory, AccessToken, RefreshToken
from app.core.utils import has_type_error
from app.persistences.orm.factories import DoctorFactory


def test_refresh_token(client):
    user = DoctorFactory()
    refresh = RefreshToken.for_user(user)
    res = client.post(fastapi.url_path_for("get_access_token"), json={
        "refresh": str(refresh)
    })
    access = token_factory(res.json()["access"])
    assert res.status_code == 200
    assert isinstance(access, AccessToken)


def test_wrong_refresh_token(client):
    res = client.post(fastapi.url_path_for("get_access_token"), json={
        "refresh": "fff"
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.token")
