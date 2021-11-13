from os import getenv

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session
from api.repositoories.orm import metadata


@pytest.fixture(scope='function')
def db():
    engine = create_engine(f"mysql://{getenv('MYSQL_USER')}:"
                           f"{getenv('MYSQL_PASSWORD')}@"
                           f"{getenv('MYSQL_HOST')}/test_{getenv('MYSQL_DATABASE')}",
                           echo=False, future=True)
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
