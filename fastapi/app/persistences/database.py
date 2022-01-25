from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker

from app.persistences.orm import metadata
from app.persistences.sqla import DBSession
from settings import settings

class SQLADatabase:
    def __init__(self):
        self.url = URL.create(drivername="mysql", username=settings.MYSQL_USER, password=settings.MYSQL_PASSWORD,
            host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
        self.engine = create_engine( self.url
            ,echo=False, future=True)
        self.session_factory = sessionmaker(bind=self.engine, autoflush=False)

    def create_database(self):
        metadata.create_all(bind=self.engine)

