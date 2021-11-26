from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.persistences.orm import metadata
from settings import settings

class SQLADatabase:
    def __init__(self):
        self.url = f"mysql://{settings.MYSQL_USER}:"\
            f"{settings.MYSQL_PASSWORD}@"\
            f"{settings.MYSQL_HOST}/{settings.MYSQL_DATABASE}"
        self.engine = create_engine( self.url
            ,echo=False, future=True)
        self.session_factory = sessionmaker(bind=self.engine, expire_on_commit=False)

    def create_database(self):
        metadata.create_all(bind=self.engine)