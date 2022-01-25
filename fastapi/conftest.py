import pytest
from sqlalchemy import create_engine, event
from sqlalchemy.engine import URL, make_url
from sqlalchemy.orm import sessionmaker
from sqlalchemy_utils import drop_database, create_database, database_exists

from starlette.testclient import TestClient

from app.api.main import fastapi
from app.core.tokens import AccessToken
from app.core.utils import TestSession
from app.modules.user import User
from app.persistences.sqla import db as sqla_db

from app.persistences.orm import metadata
from app.persistences.orm.factories import DetailsFactory, PatientFactory, RdvFactory, AbsenceFactory, DoctorFactory, \
    ScheduleFactory, SettingFactory, UserFactory
from settings import settings


class SQLATestDatabase():
    def __init__(self, session_factory):
        self.session_factory = session_factory


class SQLATestSession(TestSession):
    def __init__(self, sqla_sesssion):
        self.session = sqla_sesssion

    def get_all(self, model):
        self.session.expire_all()
        return self.session.query(model).all()

    def get_last(self, model):
        self.session.expire_all()
        return self.session.query(model).first()

    def delete(self, entity):
        self.session.delete(entity)
        self.session.commit()

    def get(self, model, pk):
        self.session.expire_all()
        return self.session.query(model).get(pk)

    def refresh(self, entity):
        self.session.refresh(entity)


@pytest.fixture()
def db(sqla_session):
    yield SQLATestSession(sqla_sesssion=sqla_session)


@pytest.fixture(autouse=True, scope="session")
def set_test_settings():
    settings.CELERY_BROKER_URL = 'memory://'
    settings.CELERY_TASK_ALWAYS_EAGER = True
    settings.CELERY_TASK_EAGER_PROPAGATES = True


@pytest.fixture()
def client(sqla_session, session_factory):
    yield TestClient(fastapi)


@pytest.fixture()
def auth_client(client):
    def inner(user: User):
        token = AccessToken.create(user)
        client.headers["Authorization"] = f"Bearer {token}"
        return client

    return inner


@pytest.fixture(scope="session")
def db_url():
    return make_url(
        f"mysql://{settings.MYSQL_USER}:{settings.MYSQL_PASSWORD}@{settings.MYSQL_HOST}/test_{settings.MYSQL_DATABASE}")


@pytest.fixture(scope="session")
def factories():
    return [
        PatientFactory, DoctorFactory, DetailsFactory, RdvFactory, AbsenceFactory,
        SettingFactory, ScheduleFactory, UserFactory
    ]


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
def db_schema(engine):
    db_exists = database_exists(engine.url)
    if not db_exists:
        create_database(engine.url)
        metadata.create_all(bind=engine)
    yield
    drop_database(engine.url)


@pytest.fixture()
def connection(db_schema, engine):
    connection = engine.connect()
    yield connection
    connection.close()


@pytest.fixture()
def transaction(connection):
    transaction = connection.begin()
    yield transaction
    transaction.rollback()


@pytest.fixture()
def session_factory(connection):
    session_factory = sessionmaker(bind=connection, autoflush=False)
    sqla_db.session_factory = session_factory
    fastapi.container.db.override( SQLATestDatabase(session_factory=session_factory) )
    with fastapi.container.uow.reset():
        return session_factory


@pytest.fixture()
def sqla_session(request, connection, transaction, session_factory, factories):
    session = session_factory()
    for factory in factories:
        factory._meta.sqlalchemy_session = session
        factory._meta.sqlalchemy_session_persistence = "commit"

    nested = connection.begin_nested()

    @event.listens_for(session, "after_transaction_end")
    def end_savepoint(session, transaction):
        nonlocal nested
        if not nested.is_active:
            nested = connection.begin_nested()

    yield session
    session.close()
