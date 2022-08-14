from datetime import datetime, timezone, timedelta
from typing import Tuple

from app.core.email import email_service
from app.core.exceptions import UnAuthorized, InvalidCurrentPassword, InvalidToken, ExpiredToken
from app.core.globals import config
from app.core.tokens import RefreshToken, token_factory, AccessToken
from app.core.unit_of_work import uow
from app.modules.user.models import User
from app.modules.user.password_service import update_user_password
from itsdangerous import URLSafeTimedSerializer
from app.core.globals import config


def delete_account(user: User):
    uow.delete(user)


def get_access_and_refresh_token(email: str, password: str) -> Tuple[AccessToken, RefreshToken]:
    """
    Verify the validity of the email and password and generate an access and refresh token.
    Change the hash of the user's password if this one is deprecated.

    :param email: email of the user
    :param password: password of the user
    :raise UnAuthorized: if the email or password is invalid
    :returns: RefreshToken, AccessToken
    """
    user = uow.user.get_by_email(email=email)
    if not user:
        raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
    if not user.verify_password(password):
        raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
    update_user_password(user=user, plain_password=password)
    refresh = RefreshToken.for_user(user)
    user.last_login = datetime.now(tz=timezone.utc)
    return refresh, refresh.access_token


def change_user_info(user: User, firstname: str, lastname: str, email: str, phone_number: str):
    user.firstname = firstname
    user.lastname = lastname
    user.email = email
    user.phone_number = phone_number


def change_password(user: User, old_password: str, password: str):
    if not user.verify_password(old_password):
        raise InvalidCurrentPassword()
    user.set_password(password)


def get_access_token(refresh: str) -> AccessToken:
    """
    Generate an access token for the user's refresh token

    :param refresh: a refresh token owned by a user
    :return: an access token for the same user
    """
    refresh = token_factory(refresh)
    if not isinstance(refresh, RefreshToken):
        raise InvalidToken()
    return refresh.access_token


def verify_refresh_token(refresh: str) -> RefreshToken:
    """
    Verify the validity of the refresh token and generate a new one for the user's refresh token.

    :param refresh: a refresh token owned by a user
    :return: a new refresh token for the same user
    """
    refresh = token_factory(refresh)
    if not isinstance(refresh, RefreshToken):
        raise InvalidToken()
    return refresh.create_new_refresh()


def forget_password(email: str):
    """
    Send the forgets password's mail if the email exists in the app.
    Embed a unique token
    """
    user = uow.user.get_by_email(email=email)
    if user is not None:
        token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
        token = token_builder.dumps({"user": user.id, "password": user.password})
        email_service.send(to=email, template="forget_password_email.html", data={
            "token": token, "user": {"firstname": user.firstname, "lastname": user.lastname}
        })


def reset_password(token: str, password: str):
    token_builder = URLSafeTimedSerializer(secret_key=config["global"]["secret_key"].get(str))
    token_duration = timedelta(**config["token"]["reset_token_duration"].get())
    valid, data = token_builder.loads_unsafe(token, max_age=int(token_duration.total_seconds()))
    if not valid:
        raise InvalidToken()
    user = uow.user.get_by_pk(data.get("user"))
    if user.password != data.get("password"):
        raise ExpiredToken()
    user.set_password(password)
