from datetime import datetime
from uuid import uuid4

import jwt

from app.core.utils import date_to_int
from app.modules.user.models import User
from settings import settings


def token_factory(token, secret=settings.SECRET_KEY, algorithm="HS256"):
    """
    Decode and create a token instance based on the raw token passed in parameter
    if the token is valid
    :param token: raw token
    :param secret: secret used by the raw token
    :param algorithm: algorithm used by the raw token
    :return: token instance based on the token_type claim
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

    def __init__(self, payload, secret, algorithm):
        self.secret = secret
        self.algorithm = algorithm
        self.payload = payload

    @classmethod
    def create(cls, user: User, secret=settings.SECRET_KEY, algorithm="HS256"):
        """
        Create a Token for the user passed in parameter
        :param user: user entity
        :param secret: secret to use to encode the token
        :param algorithm: algorithm to use to encode the token
        :return: user's token
        """
        payload = {"sub": user.id, "iat": date_to_int(datetime.now()),
                   "jti": cls.create_jti()}
        if cls.token_type:
            payload['token_type'] = cls.token_type
        if cls.lifetime:
            payload['exp'] = cls.create_exp()
        return cls(payload=payload, secret=secret, algorithm=algorithm)

    @classmethod
    def create_exp(cls):
        date = datetime.now() + cls.lifetime
        return int(date.timestamp())

    @classmethod
    def create_jti(cls):
        return uuid4().hex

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
        payload = self.payload.copy()
        payload['jti'] = AccessToken.create_jti()
        payload['token_type'] = AccessToken.token_type
        payload['exp'] = AccessToken.create_exp()
        return AccessToken(payload=payload, secret=self.secret, algorithm=self.algorithm)
