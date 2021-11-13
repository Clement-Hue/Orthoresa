from os import getenv

import pytest
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

from api.repositoories.orm import metadata

load_dotenv()


def create_database(db_url, db_name ):
    engine = create_engine(db_url)
    engine.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
    engine.dispose()


def set_db_name(request):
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
    yield session

    session.remove()
    transaction.rollback()
    connection.close()



