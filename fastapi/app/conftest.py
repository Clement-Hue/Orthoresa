import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

from app.repositories.orm import metadata
from settings import settings
from app.repositories.orm.factories import PatientFactory, DoctorFactory, DetailsFactory, \
    RdvFactory, AbsenceFactory, SettingFactory, ScheduleFactory


def create_test_db(db_url, db_name):
    engine = create_engine(db_url)
    engine.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    engine.dispose()


def set_db_name(request):
    """
    Create a database for each thread when using pytest-xdist
    """
    suffix = getattr(request.config, "workerinput", {}).get("workerid")
    db_name = f"test_{settings.MYSQL_DATABASE}"
    if suffix:
        db_name = "{}_{}".format(db_name, suffix)
    return db_name

@pytest.fixture()
def connection(request):
    db_name = set_db_name(request)
    db_url = f"mysql://{settings.MYSQL_USER}:" \
             f"{settings.MYSQL_PASSWORD}@" \
             f"{settings.MYSQL_HOST}/"
    create_test_db(db_url, db_name)
    engine = create_engine(db_url + db_name)
    metadata.create_all(bind=engine)
    connection = engine.connect()
    return connection

@pytest.fixture()
def db(connection):
    transaction = connection.begin()
    session = scoped_session(sessionmaker(bind=connection, expire_on_commit=True))
    register_factories(session)
    yield session
    transaction.rollback()
    connection.close()


def register_factories(session):
    PatientFactory._meta.sqlalchemy_session = session
    DoctorFactory._meta.sqlalchemy_session = session
    DetailsFactory._meta.sqlalchemy_session = session
    RdvFactory._meta.sqlalchemy_session = session
    AbsenceFactory._meta.sqlalchemy_session = session
    SettingFactory._meta.sqlalchemy_session = session
    ScheduleFactory._meta.sqlalchemy_session = session
