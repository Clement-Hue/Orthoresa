import logging

import pytest
from fast_alchemy.testing.db_client import TestDatabase

from starlette.testclient import TestClient

from app.api.main import fastapi
from app.core.test_utils import DBTest
from app.core.tokens import AccessToken
from app.modules.user.models import User
from app.core.globals import db as app_db

from app.persistences.orm import metadata
from settings import settings

disable_loggers = ['factory.generate', "faker.factory"]

def pytest_configure():
    for logger_name in disable_loggers:
        logger = logging.getLogger(logger_name)
        logger.disabled = True
@pytest.fixture()
def db(sqla_session):
    yield DBTest(sqla_session=sqla_session)

@pytest.fixture(scope="session")
def database_setup():
    db_client = TestDatabase(db=app_db, factories_module="app.persistences.orm.factories")
    db_client.create_test_database(metadata)
    yield db_client
    db_client.release()

@pytest.fixture(autouse=True, scope="session")
def set_test_settings():
    settings.CELERY_BROKER_URL = 'memory://'
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.CELERY_TASK_EAGER_PROPAGATES = True
    settings.EMAIL_BACKEND = "app.core.email.backend.DummyBackend"
    settings.DEFAULT_FROM_EMAIL = "orthoresa@test.fr"
    settings.MYSQL_DATABASE = f"test_{settings.MYSQL_DATABASE}"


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
def sqla_session(database_setup):
    with database_setup.start_test_session() as session:
        yield session

