from datetime import datetime
from uuid import uuid4

import jwt

from app.core.utils import date_to_int
from app.modules.user.models import User
from settings import settings


def token_factory(token, secret=settings.SECRET_KEY, algorithm="HS256"):
    """
    Decode and create a token instance based on the raw token passed in parameter
    if the token is valid.

    :param token: raw token
    :param secret: secret used by the raw token
    :param algorithm: algorithm used by the raw token
    :return: AccessToken or RefreshToken based on token_type claim
    """
    payload = jwt.decode(token, secret, algorithms=algorithm)
    factory = Token
    if payload.get("token_type") == AccessToken.token_type:
        factory = AccessToken
    if payload.get("token_type") == RefreshToken.token_type:
        factory = RefreshToken
    return factory(payload=payload, secret=secret, algorithm=algorithm)


class Token:
    token_type = None
    lifetime = None

    def __init__(self, secret=settings.SECRET_KEY, algorithm="HS256", payload=None):
        self.secret = secret
        self.algorithm = algorithm
        self.payload = payload if payload is not None else self.create_payload()

    @classmethod
    def create(cls, user: User, secret=settings.SECRET_KEY, algorithm="HS256"):
        """
        Create a Token for the user passed in parameter

        :param user: user entity
        :param secret: secret to use to encode the token
        :param algorithm: algorithm to use to encode the token
        :return: user's token
        """
        token = cls(secret=secret, algorithm=algorithm)
        token.payload["sub"] = user.id
        return token

    def create_payload(self):
        payload = {"iat": date_to_int(datetime.now()), "jti": uuid4().hex}
        if self.token_type:
            payload['token_type'] = self.token_type
        if self.lifetime:
            payload['exp'] = int((datetime.now() + self.lifetime).timestamp())
        return payload


    def __str__(self):
        return jwt.encode(self.payload, self.secret, algorithm=self.algorithm)


class AccessToken(Token):
    token_type = 'access'
    lifetime = settings.ACCESS_TOKEN_EXPIRE


class RefreshToken(Token):
    token_type = "refresh"
    lifetime = settings.REFRESH_TOKEN_EXPIRE

    @property
    def access_token(self):
        """
        Create an access's token for the same user of this refresh token

        :return: AccessToken
        """
        token = AccessToken(secret=self.secret, algorithm=self.algorithm)
        sub = self.payload.get("sub", None)
        if sub is not None:
            token.payload["sub"] = sub
        return token
