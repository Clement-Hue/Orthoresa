from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, scoped_session

from app.repositories.orm import metadata


class SQLADatabase:
    def __init__(self, db_url: str, expire_on_commit=False):
        self.engine = create_engine(db_url, echo=False, future=True)
        self.session_factory = sessionmaker(bind=self.engine, expire_on_commit=expire_on_commit)

    def create_database(self):
        metadata.create_all(bind=self.engine)