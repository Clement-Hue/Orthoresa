import pytest
from dependency_injector.wiring import Provider

from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker
from starlette.testclient import TestClient

from app.api.deps import get_unit_of_work
from app.api.main import fastapi

from app.persistences.repositories.unit_of_work import SQLAUnitOfWork
from app.core.interfaces import TestDatabase, TestSession
from app.persistences.orm import metadata
from app.persistences.orm.factories import PatientFactory, DoctorFactory, DetailsFactory, RdvFactory, AbsenceFactory, \
    SettingFactory, ScheduleFactory
from settings import settings

@pytest.fixture()
def db(request):
    db = SQLATestDatabase()
    db.start(request)
    yield db.get_session()
    db.end()


class SQLATestSession(TestSession):
    def __init__(self, session_factory, connection):
        self.session_factory = session_factory
        self.session = session_factory()
        self.register_factories(self.session)
        self.nested = connection.begin_nested()

        @event.listens_for(self.session, "after_transaction_end")
        def end_savepoint(session, transaction):
            if not self.nested.is_active:
                self.nested = connection.begin_nested()


    def get_all(self, model):
        return self.session.query(model).all()

    def get_last(self, model):
        return self.session.query(model).first()


    def register_factories(self, session):
        for factory in [
            PatientFactory, DoctorFactory, DetailsFactory, RdvFactory, AbsenceFactory,
            SettingFactory, ScheduleFactory
        ]:
            factory._meta.sqlalchemy_session = session
            factory._meta.sqlalchemy_session_persistence = "commit"

    def get_unit_of_work(self) -> 'UnitOfWork':
        return  SQLAUnitOfWork(session_factory=self.session_factory)

class SQLATestDatabase(TestDatabase):
    def create_test_db(self, db_url, db_name):
        engine = create_engine(db_url)
        engine.execute(f"CREATE DATABASE IF NOT EXISTS {db_name}")
        engine.dispose()

    def set_db_name(self, config):
        """
        Create a database for each thread when using pytest-xdist
        """
        suffix = getattr(config, "workerinput", {}).get("workerid")
        db_name = f"test_{settings.MYSQL_DATABASE}"
        if suffix:
            db_name = "{}_{}".format(db_name, suffix)
        return db_name


    def get_session(self, **kwargs) -> SQLATestSession:
        return SQLATestSession(session_factory=self.session_factory,
                               connection=self.connection)


    def end(self):
        self.transaction.rollback()
        self.connection.close()


    def start(self, request):
        db_name = self.set_db_name(request.config)
        db_url = f"mysql://{settings.MYSQL_USER}:" \
                 f"{settings.MYSQL_PASSWORD}@" \
                 f"{settings.MYSQL_HOST}/"
        self.create_test_db(db_url, db_name)
        engine = create_engine(db_url + db_name, echo=False)
        metadata.create_all(bind=engine)
        self.connection = engine.connect()
        self.transaction = self.connection.begin()
        self.session_factory = sessionmaker(bind=self.connection)


@pytest.fixture()
def client(db: TestSession):
    fastapi.container.uow.override(db.get_unit_of_work())
    return TestClient(fastapi)