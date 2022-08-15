import pytest, logging
from fast_sqlalchemy.testing.db_client import TestDatabase
from starlette.testclient import TestClient

from app.api.main import fastapi
from app.core.test_utils import DBTest
from app.core.tokens import AccessToken
from app.modules.user.models import User
from app.core.globals import db as app_db

from app.persistences.orm import metadata
from app.persistences.orm import factories

disable_loggers = ['factory.generate', "faker.factory"]

def pytest_configure():
    for logger_name in disable_loggers:
        logger = logging.getLogger(logger_name)
        logger.disabled = True
@pytest.fixture()
def db(sqla_session):
    yield DBTest(sqla_session=sqla_session)

@pytest.fixture(scope="session")
def db_client():
    db_client = TestDatabase(db=app_db, factories_modules=[factories])
    with db_client.start_connection(metadata=metadata):
        yield db_client

@pytest.fixture()
def client(sqla_session):
    yield TestClient(fastapi)

@pytest.fixture()
def auth_client(client):
    def inner(user: User):
        token = AccessToken.for_user(user)
        client.headers["Authorization"] = f"Bearer {token}"
        return client

    return inner

@pytest.fixture()
def sqla_session(db_client):
    with db_client.start_session() as session:
        yield session
