import pytest
from faker import Faker
from freezegun import freeze_time
from pytest_mock import MockerFixture

from app.api.deps import AuthRoute, get_user
from app.core.exceptions import UnAuthorized, Forbidden, NotFound
from app.core.tokens import AccessToken, RefreshToken
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.repository import UserRepository
from app.persistences.orm.factories import UserFactory


def test_auth_header_missing(mocker: MockerFixture):
    req = mocker.MagicMock()
    req.headers = {}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "missing.header"
    assert exc.value.headers == {"WWW-Authenticate": "Bearer"}


def test_invalid_token(mocker: MockerFixture):
    req = mocker.MagicMock()
    req.headers = {"Authorization": "Bearer ffff"}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "invalid.token"


def test_invalid_authorization_header(mocker: MockerFixture):
    req = mocker.MagicMock()
    req.headers = {"Authorization": "Bearer "}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "invalid.header"


def test_bearer_misspelled(db, mocker: MockerFixture):
    req = mocker.MagicMock()
    user = UserFactory()
    token = AccessToken.for_user(user)
    req.headers = {"Authorization": f"Bea {token}"}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "invalid.header"


def test_token_expired(db, mocker: MockerFixture):
    req = mocker.MagicMock()
    user = UserFactory()
    with freeze_time("2020-01-01"):
        token = AccessToken.for_user(user)
    req.headers = {"Authorization": f"Bearer {token}"}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "expired.token"


def test_user_not_in_database(db, mocker: MockerFixture):
    req = mocker.MagicMock()
    mocker.patch.object(UserRepository, "get_by_pk", side_effect=NotFound())
    fake = Faker()
    user = User(email=fake.email(), firstname=fake.first_name(), lastname=fake.last_name(), is_active=True)
    token = AccessToken.for_user(user)
    req.headers = {"Authorization": f"Bearer {token}"}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "unknown.user"


def test_should_add_user_in_request(db, mocker: MockerFixture):
    req = mocker.MagicMock()
    fake = Faker()
    user = User(email=fake.email(), firstname=fake.first_name(), lastname=fake.last_name(), is_active=True)
    mocker.patch.object(UserRepository, "get_by_pk", return_value=user)
    token = AccessToken.for_user(user)
    req.headers = {"Authorization": f"Bearer {token}"}
    auth_route = AuthRoute()
    auth_route(req)
    assert req.state.user == user
    assert get_user(request=req) == user


def test_doctor_route(db, mocker: MockerFixture):
    req = mocker.MagicMock()
    fake = Faker()
    user = User(email=fake.email(), firstname=fake.first_name(), lastname=fake.last_name(), is_active=True)
    mocker.patch.object(UserRepository, "get_by_pk", return_value=user)
    token = AccessToken.for_user(user)
    req.headers = {"Authorization": f"Bearer {token}"}
    auth_route = AuthRoute(Doctor)
    with pytest.raises(Forbidden) as exc:
        auth_route(req)
    assert exc.value.type == "not_allowed.user"

def test_not_access_token(db, mocker:MockerFixture):
    req = mocker.MagicMock()
    user = UserFactory()
    token = RefreshToken.for_user(user)
    req.headers = {"Authorization": f"Bearer {token}"}
    auth_route = AuthRoute()
    with pytest.raises(UnAuthorized) as exc:
        auth_route(req)
    assert exc.value.type == "invalid.token"
