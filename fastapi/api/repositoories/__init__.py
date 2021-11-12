from os import getenv
from dotenv import load_dotenv


from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session

load_dotenv()

engine = create_engine(f"mysql://{getenv('MYSQL_USER')}:"
                       f"{getenv('MYSQL_PASSWORD')}@"
                       f"{getenv('MYSQL_HOST')}/{getenv('MYSQL_DATABASE')}",
                       echo=True, future=True)
SessionLocal = sessionmaker(bind=engine)
db: Session = SessionLocal()