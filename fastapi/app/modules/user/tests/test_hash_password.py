from passlib.context import CryptContext
from pytest_mock import MockerFixture

from app.core.unit_of_work import UnitOfWork
from app.core.utils import pwd_context
from app.modules.user import User, UserService


def test_hashing_user_password():
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.set_password("mypass")
    assert pwd_context.verify("mypass", user.password) is True

def test_verify_password():
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = pwd_context.hash("pass")
    assert user.verify_password("pass") is True

def test_django_password(mocker: MockerFixture):
    uow = mocker.MagicMock()
    user_service = UserService(uow)
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = "pbkdf2_sha256$216000$1bsCy9b3Giyi$rgloRKlvtTrkfdi5iBz/tkceSWn0RB7g50XaW/7NiMA="
    assert user.verify_password("sisole") is True
    user_service.update_user_password(user, "sisole")
    assert pwd_context.identify(user.password) == "pbkdf2_sha256"
    assert user.verify_password("sisole") is True


def test_update_password_on_login(mocker: MockerFixture):
    uow: UnitOfWork = mocker.MagicMock()
    user_service = UserService(uow)
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = "pbkdf2_sha256$216000$1bsCy9b3Giyi$rgloRKlvtTrkfdi5iBz/tkceSWn0RB7g50XaW/7NiMA="
    uow.user.get_user_by_email.return_value = user
    user_service.login("pierre@hotmail.fr", password="sisole")
    assert pwd_context.identify(user.password) == "pbkdf2_sha256"
