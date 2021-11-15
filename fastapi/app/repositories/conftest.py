from os import getenv

import pytest
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

from app.repositories.orm.factories import PatientFactory, DoctorFactory, DetailsFactory, \
    RdvFactory, AbsenceFactory, SettingFactory, ScheduleFactory
from app.repositories.orm import metadata

load_dotenv()


def create_database(db_url, db_name ):
    engine = create_engine(db_url)
    engine.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    engine.dispose()


def set_db_name(request):
    """
    Create a database for each thread when using pytest-xdist
    """
    suffix = getattr(request.config, "workerinput", {}).get("workerid")
    db_name = f"test_{getenv('MYSQL_DATABASE')}"
    if suffix:
        db_name = "{}_{}".format(db_name, suffix)
    return db_name

@pytest.fixture(scope='function')
def db(request):
    db_name = set_db_name(request)
    db_url = f"mysql://{getenv('MYSQL_USER')}:"\
                           f"{getenv('MYSQL_PASSWORD')}@"\
                           f"{getenv('MYSQL_HOST')}/"
    create_database(db_url, db_name )
    engine = create_engine(db_url + db_name, echo=False, future=True )
    metadata.create_all(bind=engine)
    connection = engine.connect()
    transaction = connection.begin()

    session = scoped_session(
        sessionmaker( bind=connection)
    )
    register_factories(session)
    session.begin = session.begin_nested # creating a transaction should be a nested one
    yield session

    session.remove()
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


