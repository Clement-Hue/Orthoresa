from contextvars import ContextVar
from typing import Optional, Dict

from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import Session, sessionmaker

from app.core.events import event_bus
from settings import settings

_session: ContextVar[Optional[Session]] = ContextVar("session", default=None)


class DBSession():
    def __init__(self, session_args: Dict = None):
        self._token = None
        self.session_args = session_args or {}
        self.url = URL.create(drivername="mysql", username=settings.MYSQL_USER, password=settings.MYSQL_PASSWORD,
                         host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
        self.engine = create_engine(self.url, echo=False, future=True)
        self.session_factory = sessionmaker(bind=self.engine)

    @property
    def session(self) -> Session:
        session = _session.get()
        if session is None:
            session = self.session_factory()
            _session.set(session)

        return session

    def __enter__(self):
        self._token = _session.set(self.session_factory())

    def __exit__(self, exc_type, exc_val, exc_tb):
        session = _session.get()
        if exc_type is None:
            session.commit()
            event_bus.publish_events()
        session.close()
        _session.reset(self._token)


db = DBSession()
