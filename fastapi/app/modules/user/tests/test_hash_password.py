from pytest_mock import MockerFixture

from app.core.unit_of_work import UnitOfWork
from app.core.utils import pwd_context
from app.modules.user import User, Login, SQLAUserRepository
from app.modules.user.handlers import LoginHandler
from app.modules.user.utils import update_user_password


def test_hashing_user_password(db):
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.set_password("mypass")
    assert pwd_context.verify("mypass", user.password) is True

def test_verify_password(db):
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = pwd_context.hash("pass")
    assert user.verify_password("pass") is True

def test_django_password(db, mocker: MockerFixture):
    uow = mocker.MagicMock()
    login_handler = LoginHandler(uow=uow)
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = "pbkdf2_sha256$216000$1bsCy9b3Giyi$rgloRKlvtTrkfdi5iBz/tkceSWn0RB7g50XaW/7NiMA="
    assert user.verify_password("sisole") is True
    update_user_password(user, "sisole")
    assert pwd_context.identify(user.password) == "pbkdf2_sha256"
    assert user.verify_password("sisole") is True


def test_update_password_on_login(db, mocker: MockerFixture):
    login_handler = LoginHandler()
    user = User(firstname="Pierre", lastname="Ouili", email="pierre@hotmail.fr")
    user.password = "pbkdf2_sha256$216000$1bsCy9b3Giyi$rgloRKlvtTrkfdi5iBz/tkceSWn0RB7g50XaW/7NiMA="
    mocker.patch.object(SQLAUserRepository, "get_by_email", return_value=user)
    login_handler.execute(Login(email="pierre@hotmail.fr", password="sisole"))
    assert pwd_context.identify(user.password) == "pbkdf2_sha256"
