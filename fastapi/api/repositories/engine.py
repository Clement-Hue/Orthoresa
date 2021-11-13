from os import getenv
from dotenv import load_dotenv


from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session

from api.repositories.orm import metadata

load_dotenv()

engine = create_engine(f"mysql://{getenv('MYSQL_USER')}:"
                       f"{getenv('MYSQL_PASSWORD')}@"
                       f"{getenv('MYSQL_HOST')}/{getenv('MYSQL_DATABASE')}",
                       echo=False, future=True)
SessionLocal = sessionmaker(bind=engine)
db: Session = SessionLocal()
metadata.create_all(bind=engine)
