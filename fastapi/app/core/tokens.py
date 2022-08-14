from datetime import datetime, timezone, timedelta
from uuid import uuid4

import jwt
from jwt import ExpiredSignatureError, InvalidTokenError

from app.core.exceptions import AccountNotActivated, ExpiredToken, InvalidToken
from app.core.unit_of_work import uow
from app.modules.user.models import User
from app.core.globals import config


def token_factory(token, secret=config["global"]["secret_key"].get(str), algorithm="HS256"):
    """
    Decode and create a token instance based on the raw token passed as a parameter
    if the token is valid.

    :param token: raw token
    :param secret: secret used by the raw token
    :param algorithm: algorithm used by the raw token
    :raise InvalidToken: if the token is invalid
    :raise ExpiredToken: if the token is expired
    :return: AccessToken or RefreshToken based on token_type claim
    """
    try:
        payload = jwt.decode(token, secret, algorithms=algorithm)
        factory = Token
        if payload.get("token_type") == AccessToken.token_type:
            factory = AccessToken
        if payload.get("token_type") == RefreshToken.token_type:
            factory = RefreshToken
        return factory(payload=payload, secret=secret, algorithm=algorithm)
    except ExpiredSignatureError as e:
        raise ExpiredToken() from e
    except InvalidTokenError as e:
        raise InvalidToken() from e


class Token:
    token_type = None
    lifetime = None

    def __init__(self, secret=config["global"]["secret_key"].get(str), algorithm="HS256", payload=None):
        self.secret = secret
        self.algorithm = algorithm
        self.payload = payload if payload is not None else self.create_payload()

    @classmethod
    def for_user(cls, user: User, secret=config["global"]["secret_key"].get(str), algorithm="HS256"):
        """
        Create a Token for the user passed as a parameter. The account of the user
        must be activated.

        :param user: user entity
        :param secret: secret to use to encode the token
        :param algorithm: algorithm to use to encode the token
        :raise AccountNotActivated: if the account of the user is not activated
        :return: user's token
        """
        token = cls(secret=secret, algorithm=algorithm)
        if not user.is_active:
            raise AccountNotActivated()
        token.payload["sub"] = user.id
        return token

    def create_payload(self):
        payload = {"iat": datetime.now(tz=timezone.utc), "jti": uuid4().hex}
        if self.token_type:
            payload['token_type'] = self.token_type
        if self.lifetime:
            payload['exp'] = datetime.now(tz=timezone.utc) + self.lifetime
        return payload

    def get_user(self):
        """
        Get the user owning this token if the sub's claim is set

        :return: the user or None if the sub's claim is absent
        :raise NotFound: if the user doesn't exist
        """
        user_id = self.payload.get("sub", None)
        if user_id is not None:
            return uow.user.get_by_pk(user_id)

    def __str__(self):
        return jwt.encode(self.payload, self.secret, algorithm=self.algorithm)


class AccessToken(Token):
    token_type = 'access'
    lifetime = timedelta(**config["token"]["access_token_duration"].get(object))


class RefreshToken(Token):
    token_type = "refresh"
    lifetime = timedelta(**config["token"]["refresh_token_duration"].get(object))

    @property
    def access_token(self):
        """
        Create an access's token for the same user of this refresh token if it
        belongs to an user. Otherwise, it returns an anonymous access token

        :return: AccessToken
        """
        user = self.get_user()
        return AccessToken.for_user(user, secret=self.secret, algorithm=self.algorithm) if user \
            else AccessToken(secret=self.secret, algorithm=self.algorithm)

    def create_new_refresh(self):
        """
        Return a new refresh token for the same user if this token belongs to
        a user. Otherwise, it returns a new anonymous refresh token

        :return: A new refresh token
        """
        user = self.get_user()
        return RefreshToken.for_user(user, secret=self.secret, algorithm=self.algorithm) if user \
            else RefreshToken(secret=self.secret, algorithm=self.algorithm)
