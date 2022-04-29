from contextvars import ContextVar
from typing import Optional, Dict

from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import Session, sessionmaker

from settings import settings

_session: ContextVar[Optional[Session]] = ContextVar("session", default=None)


class DBSession:
    def __init__(self, session_args: Dict = None):
        self.session_args = session_args or {}
        self.url = URL.create(drivername="mariadb+pymysql", username=settings.MYSQL_USER,
                              password=settings.MYSQL_PASSWORD,
                              host=settings.MYSQL_HOST, database=settings.MYSQL_DATABASE)
        self.engine = create_engine(self.url, echo=False, future=True, pool_recycle=28800)
        self.session_factory = sessionmaker(bind=self.engine, autoflush=False)

    @property
    def session(self) -> Session:
        session = _session.get()
        if session is None:
            session = self.session_factory()
            _session.set(session)

        return session

    def init_session(self):
        return _session.set(self.session_factory())

    def close_session(self, token):
        session = _session.get()
        session.close()
        _session.reset(token)


db = DBSession()
