import pytest
import importlib, inspect

from factory.alchemy import SQLAlchemyModelFactory
from sqlalchemy import create_engine, event
from sqlalchemy.engine import URL, make_url
from sqlalchemy.exc import InternalError
from sqlalchemy.orm import sessionmaker
from sqlalchemy_utils import database_exists, drop_database, create_database

from starlette.testclient import TestClient

from app.api.main import fastapi
from app.core.test_utils import DBTest
from app.core.tokens import AccessToken
from app.modules.user.models import User
from app.core.globals import db as sqla_db, config

from app.persistences.orm import metadata
from settings import settings

@pytest.fixture()
def db(sqla_session):
    yield DBTest(sqla_session=sqla_session)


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


@pytest.fixture(scope="session")
def db_url():
    return URL.create(
        drivername="mariadb+pymysql", username=config["database"]["user"].get(str),
        password=config["database"]["password"].get(str),
        host=config["database"]["host"].get(str), database=config["database"]["name"].get(str))


@pytest.fixture(scope="session")
def factories():
    return [cls for _, cls in inspect.getmembers(importlib.import_module("app.persistences.orm.factories"),
                                                    inspect.isclass)
            if issubclass(cls, SQLAlchemyModelFactory) and cls != SQLAlchemyModelFactory]


@pytest.fixture(scope="session")
def engine(request, db_url: URL):
    engine = create_engine(db_url)
    # Put a suffix like _gw0, _gw1 etc on xdist processes
    xdist_suffix = getattr(request.config, 'workerinput', {}).get('workerid')
    if engine.url.database != ':memory:' and xdist_suffix is not None:
        xdist_url = db_url.set(database='{}_{}'.format(engine.url.database, xdist_suffix))
        engine = create_engine(xdist_url)  # override engine
    yield engine
    engine.dispose()


@pytest.fixture(scope="session")
def create_db(engine):
    try:
        db_exists = database_exists(engine.url)
    except InternalError:
        db_exists = False
    if not db_exists:
        create_database(engine.url)
        metadata.create_all(bind=engine)
    yield
    drop_database(engine.url)


@pytest.fixture(scope="session")
def connection(create_db, engine):
    connection = engine.connect()
    yield connection
    connection.close()


@pytest.fixture()
def transaction(connection):
    transaction = connection.begin()
    yield transaction
    transaction.rollback()


@pytest.fixture()
def sqla_session(connection, transaction, factories):
    sqla_db._session_factory = sessionmaker(bind=connection, autoflush=False)
    with sqla_db.session_ctx():
        for factory in factories:
            factory._meta.sqlalchemy_session = sqla_db.session
            factory._meta.sqlalchemy_session_persistence = "commit"

        nested = connection.begin_nested()
        @event.listens_for(sqla_db.session, "after_transaction_end")
        def end_savepoint(session, transaction):
            nonlocal nested
            if not nested.is_active:
                nested = connection.begin_nested()

        yield sqla_db.session

