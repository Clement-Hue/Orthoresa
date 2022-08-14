from datetime import datetime, timezone
from uuid import UUID

import jwt
import pytest
from freezegun import freeze_time
from pydantic.schema import timedelta

from app.core.exceptions import ExpiredToken, InvalidToken
from app.core.test_utils import not_raises
from app.core.tokens import Token, AccessToken, RefreshToken, token_factory
from app.persistences.orm.factories import UserFactory, DoctorFactory
from app.core.globals import config


@freeze_time(datetime(2020, 1, 1, hour=9, microsecond=5))
def test_encode_token(db):
    user = UserFactory()
    token = Token.for_user(user=user)
    assert token.payload['sub'] == user.id
    assert token.payload['iat'] == datetime.now(tz=timezone.utc)
    assert UUID(token.payload['jti'])


@freeze_time("2020-01-01")
def test_decode_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": datetime.now(tz=timezone.utc) + timedelta(minutes=30)}
    raw_token = jwt.encode(payload,
                           config["global"]["secret_key"].get(str), algorithm="HS256")
    token = token_factory(raw_token)
    assert token.payload == {**payload, "exp": int((datetime.now(tz=timezone.utc) + timedelta(minutes=30)).timestamp())}
    assert str(token) == raw_token


def test_get_token_string_value(db):
    user = UserFactory()
    token = Token.for_user(user=user)
    assert str(token) == jwt.encode(token.payload, config["global"]["secret_key"].get(str), algorithm="HS256")


def test_token_expired(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": datetime(2020, 1, 1)}
    token = jwt.encode(payload,
                       config["global"]["secret_key"].get(str), algorithm="HS256")
    with pytest.raises(ExpiredToken):
        token_factory(token)


def test_invalid_token():
    with pytest.raises(InvalidToken):
        token_factory("ffff")


@freeze_time("2020-01-01")
def test_create_access_token(db):
    user = UserFactory()
    token = AccessToken.for_user(user=user)
    assert token.payload['token_type'] == 'access'
    assert token.payload['exp'] == datetime.now(tz=timezone.utc) + \
           timedelta(**config["token"]["access_token_duration"].get(object))
    assert isinstance(token, AccessToken)


@freeze_time("2020-01-01")
def test_create_refresh_token(db):
    user = UserFactory()
    token = RefreshToken.for_user(user=user)
    assert token.payload['token_type'] == 'refresh'
    assert token.payload['exp'] == datetime.now(tz=timezone.utc) + \
           timedelta(**config["token"]["refresh_token_duration"].get(object))
    assert isinstance(token, RefreshToken)


def test_token_factory_access_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": datetime.now(tz=timezone.utc) + timedelta(minutes=30),
               "token_type": 'access'}
    token = jwt.encode(payload, config["global"]["secret_key"].get(str), algorithm="HS256")
    access_token = token_factory(token)
    assert isinstance(access_token, AccessToken)


def test_token_factory_refresh_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": datetime.now(tz=timezone.utc) + timedelta(minutes=30),
               "token_type": 'refresh'}
    token = jwt.encode(payload,
                       config["global"]["secret_key"].get(str), algorithm="HS256")
    access_token = token_factory(token)
    assert isinstance(access_token, RefreshToken)


@freeze_time(datetime(2020, 1, 1, hour=9, microsecond=5))
def test_get_access_token_from_refresh(db):
    user = DoctorFactory()
    refresh = RefreshToken.for_user(user=user)
    refresh.payload["iat"] = datetime(2021, 1, 1)
    access = refresh.access_token
    assert access.payload['sub'] == user.id
    assert access.payload['iat'] == datetime.now(tz=timezone.utc)
    assert access.payload['token_type'] == 'access'
    assert access.payload['jti'] != refresh.payload['jti']
    assert access.payload['exp'] == datetime.now(tz=timezone.utc) + \
           timedelta(**config["token"]["access_token_duration"].get(object))
    assert isinstance(access, AccessToken)


@freeze_time("2020-01-01")
def test_get_access_from_anonymous_refresh():
    refresh = RefreshToken()
    access = refresh.access_token
    assert access.payload['iat'] == datetime.now(tz=timezone.utc)
    assert access.payload['token_type'] == 'access'
    assert access.payload['jti'] != refresh.payload['jti']
    assert access.payload['exp'] == datetime.now(tz=timezone.utc) + \
           timedelta(**config["token"]["access_token_duration"].get(object))
    with pytest.raises(KeyError):
        assert access.payload["sub"]


def test_get_user_from_token(db):
    user = DoctorFactory()
    token = Token.for_user(user=user)
    assert token.get_user() == user


def test_valid_access_token(db):
    user = DoctorFactory()
    token = AccessToken.for_user(user)
    with not_raises(InvalidToken):
        assert isinstance(token_factory(str(token)), AccessToken)
