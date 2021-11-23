import pytest

from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker
from starlette.testclient import TestClient

from app.api.main import fastapi

from app.core.interfaces import TestDatabase, TestSession
from app.persistences.orm import metadata
from app.persistences.orm.factories import PatientFactory, DoctorFactory, DetailsFactory, RdvFactory, AbsenceFactory, \
    SettingFactory, ScheduleFactory
from settings import settings

@pytest.fixture()
def db(request):
    db = SQLATestDatabase()
    fastapi.container.db.override(db)
    db.start(request)
    yield db.get_session()
    db.end()


@pytest.fixture()
def client(db: TestSession):
    return TestClient(fastapi)



class SQLATestSession(TestSession):
    def __init__(self, session_factory, connection):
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
        self.engine = create_engine(db_url + db_name, echo=False)
        metadata.create_all(bind=self.engine)
        self.connection = self.engine.connect()
        self.transaction = self.connection.begin()
        self.session_factory = sessionmaker(bind=self.connection)
