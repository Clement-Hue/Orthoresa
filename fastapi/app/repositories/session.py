from os import getenv
from dotenv import load_dotenv

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


load_dotenv()

engine = create_engine(f"mysql://{getenv('MYSQL_USER')}:"
                       f"{getenv('MYSQL_PASSWORD')}@"
                       f"{getenv('MYSQL_HOST')}/{getenv('MYSQL_DATABASE')}",
                       echo=False, future=True)

SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)
