from contextvars import ContextVar

from sqlalchemy.orm import Session, sessionmaker, scoped_session

from app.modules import Doctor
from app.repositories.orm import metadata
from app.repositories.session import  engine

metadata.create_all(bind=engine)
SessionLocal = scoped_session(sessionmaker(bind=engine))

context = ContextVar('sess')
def session() -> Session:
    return context.get()

def func():
    context.set(sessionmaker(bind=engine)())
    inner()


def inner():
    print(session().query(Doctor).first().firstname)

s = SessionLocal()
print(s == SessionLocal)