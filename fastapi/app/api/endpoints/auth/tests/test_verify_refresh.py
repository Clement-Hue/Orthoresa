from app.api.main import fastapi
from app.core.tokens import RefreshToken, AccessToken, token_factory
from app.core.test_utils import has_type_error, DBTest
from app.persistences.orm.factories import DoctorFactory


def test_get_refresh(client):
    user = DoctorFactory()
    refresh = RefreshToken.for_user(user)
    res = client.post(fastapi.url_path_for("verify"), json={
        "refresh": str(refresh)
    })
    new_refresh = token_factory(res.json()["refresh"])
    assert res.status_code == 200
    assert str(new_refresh) != str(refresh)
    assert isinstance(refresh, RefreshToken)


def test_wrong_refresh_token(client):
    res = client.post(fastapi.url_path_for("verify"), json={
        "refresh": "fff"
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.token")

def test_not_a_refresh_token(client):
    user = DoctorFactory()
    access = AccessToken.for_user(user)
    res = client.post(fastapi.url_path_for("verify"), json={
        "refresh": str(access)
    })
    assert res.status_code == 401
    assert has_type_error(res, "invalid.token")

def test_not_active_user(client, db: DBTest):
    user = DoctorFactory()
    refresh = RefreshToken.for_user(user)
    user.is_active = False
    db.commit()
    res = client.post(fastapi.url_path_for("verify"), json={
        "refresh": str(refresh)
    })
    assert res.status_code == 401
    assert has_type_error(res, "not_actif.account")
