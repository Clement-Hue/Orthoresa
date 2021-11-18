from passlib.context import CryptContext
from pytest_mock import MockerFixture

from app.modules import User
from app.modules.user.service import UserService


def test_hashing_user_password():
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.set_password("mypass")
    assert pwd_context.verify("mypass", user.password) is True

def test_verify_password():
    pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = pwd_context.hash("pass")
    assert user.verify_password("pass") is True

def test_django_password(mocker: MockerFixture):
    uow = mocker.MagicMock()
    user_service = UserService(uow)
    pwd_context = CryptContext(schemes=["bcrypt", "django_pbkdf2_sha256"], deprecated="auto")
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = "pbkdf2_sha256$216000$1bsCy9b3Giyi$rgloRKlvtTrkfdi5iBz/tkceSWn0RB7g50XaW/7NiMA="
    assert user.verify_password("sisole") is True
    user_service.update_user_password(user, "sisole")
    assert pwd_context.identify(user.password) == "bcrypt"
    uow.user.save.assert_called()

