from datetime import datetime
from uuid import UUID

import jwt
import pytest
from freezegun import freeze_time
from jwt import ExpiredSignatureError
from pydantic.schema import timedelta

from app.core.tokens import Token, AccessToken, RefreshToken, token_factory
from app.persistences.orm.factories import UserFactory
from settings import settings


@freeze_time(datetime(2020, 1, 1, hour=9, microsecond=5))
def test_encode_token(db):
    user = UserFactory()
    token = Token.create(user=user)
    assert token.payload['sub'] == user.id
    assert token.payload['iat'] == int(datetime.now().timestamp())
    assert UUID(token.payload['jti'])


def test_decode_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": int((datetime.now() + timedelta(minutes=30)).timestamp()), }
    raw_token = jwt.encode(payload,
                           settings.SECRET_KEY, algorithm="HS256")
    token = token_factory(raw_token)
    assert token.payload == payload
    assert str(token) == raw_token


def test_get_token_string_value(db):
    user = UserFactory()
    token = Token.create(user=user)
    assert str(token) == jwt.encode(token.payload, settings.SECRET_KEY, algorithm="HS256")


def test_token_expired(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": int((datetime(2020, 1, 1)).timestamp())}
    token = jwt.encode(payload,
                       settings.SECRET_KEY, algorithm="HS256")
    with pytest.raises(ExpiredSignatureError):
        token_factory(token)


def test_create_access_token(db):
    user = UserFactory()
    token = AccessToken.create(user=user)
    assert token.payload['token_type'] == 'access'
    assert token.payload['exp'] == int((datetime.now() + settings.ACCESS_TOKEN_EXPIRE).timestamp())
    assert isinstance(token, AccessToken)


def test_create_refresh_token(db):
    user = UserFactory()
    token = RefreshToken.create(user=user)
    assert token.payload['token_type'] == 'refresh'
    assert token.payload['exp'] == int((datetime.now() + settings.REFRESH_TOKEN_EXPIRE).timestamp())
    assert isinstance(token, RefreshToken)


def test_token_factory_access_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": int((datetime.now() + timedelta(minutes=30)).timestamp()),
               "token_type": 'access'}
    token = jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")
    access_token = token_factory(token)
    assert isinstance(access_token, AccessToken)


def test_token_factory_refresh_token(db):
    user = UserFactory()
    payload = {"sub": user.id, "exp": int((datetime.now() + timedelta(minutes=30)).timestamp()),
               "token_type": 'refresh'}
    token = jwt.encode(payload,
                       settings.SECRET_KEY, algorithm="HS256")
    access_token = token_factory(token)
    assert isinstance(access_token, RefreshToken)


@freeze_time(datetime(2020, 1, 1, hour=9, microsecond=5))
def test_get_access_token_from_refresh(db):
    user = UserFactory()
    refresh = RefreshToken.create(user=user)
    refresh.payload["iat"] = int(datetime(2021,1,1).timestamp())
    access = refresh.access_token
    assert access.payload['sub'] == user.id
    assert access.payload['iat'] == int(datetime.now().timestamp())
    assert access.payload['token_type'] == 'access'
    assert access.payload['jti'] != refresh.payload['jti']
    assert access.payload['exp'] == int((datetime.now() + settings.ACCESS_TOKEN_EXPIRE).timestamp())
    assert isinstance(access, AccessToken)

def test_get_access_from_refresh_without_sub():
    refresh = RefreshToken()
    access = refresh.access_token
    assert access.payload['iat'] == int(datetime.now().timestamp())
    assert access.payload['token_type'] == 'access'
    assert access.payload['jti'] != refresh.payload['jti']
    assert access.payload['exp'] == int((datetime.now() + settings.ACCESS_TOKEN_EXPIRE).timestamp())
    with pytest.raises(KeyError):
        assert access.payload["sub"]
