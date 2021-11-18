from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.persistences.orm import metadata
from settings import settings

engine = create_engine( f"mysql://{settings.MYSQL_USER}:"
    f"{settings.MYSQL_PASSWORD}@"
    f"{settings.MYSQL_HOST}/{settings.MYSQL_DATABASE}"
    , echo=False, future=True)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)

def create_database():
    metadata.create_all(bind=engine)