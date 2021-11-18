from contextvars import ContextVar
import inspect

from sqlalchemy.orm import Session, sessionmaker, scoped_session

from app.modules import Doctor
from app.persistences.orm import metadata
from app.persistences.orm.session import  engine

metadata.create_all(bind=engine)
SessionLocal = scoped_session(sessionmaker(bind=engine))
context = ContextVar('session')

class UnitOfWork:
    def __init__(self):
        print('opening session')
        self.session = context.get(None) or  SessionLocal()
        print(self.session)
        context.set(self.session)

    def __del__(self):
        print("clsoing session")
        self.session.close()

def func(text: str):
    uow = UnitOfWork()
    uow.session.query(Doctor).all()
    inner()

def inner():
    uow = UnitOfWork()

func('hello')
a = SessionLocal()
b = SessionLocal()

def fetch():
    with SessionLocal() as s:
        s = SessionLocal()
        doc = s.query(Doctor).first()
    return doc
print(fetch().absences[0])