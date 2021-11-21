import pytest

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.api.main import fastapi
from app.core.unit_of_work import SQLAUnitOfWork
from app.core.utils import TestDatabase, TestSession
from app.persistences.orm import metadata
from app.persistences.orm.factories import PatientFactory, DoctorFactory, DetailsFactory, RdvFactory, AbsenceFactory, \
    SettingFactory, ScheduleFactory
from settings import settings

@pytest.fixture()
def db(request):
    db = TestSQLADatabase()
    db.start(request)
    yield db.get_session()
    db.end()


class TestSQLASession(TestSession):
    def __init__(self, connection, **kwargs):
        session_factory = sessionmaker(bind=connection, expire_on_commit=True, **kwargs)
        self.session = session_factory()
        self.register_factories(self.session)

    def get_all(self, model):
        return self.session.query(model).all()

    def get_last(self, model):
        return self.session.query(model).first()


    def register_factories(self, session):
        PatientFactory._meta.sqlalchemy_session = session
        DoctorFactory._meta.sqlalchemy_session = session
        DetailsFactory._meta.sqlalchemy_session = session
        RdvFactory._meta.sqlalchemy_session = session
        AbsenceFactory._meta.sqlalchemy_session = session
        SettingFactory._meta.sqlalchemy_session = session
        ScheduleFactory._meta.sqlalchemy_session = session

    def get_unit_of_work(self) -> 'UnitOfWork':
        return SQLAUnitOfWork(session=self.session)

class TestSQLADatabase(TestDatabase):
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


    def get_session(self, **kwargs) -> TestSQLASession:
        return TestSQLASession(connection=self.connection)


    def end(self):
        self.transaction.rollback()
        self.connection.close()


    def start(self, request):
        db_name = self.set_db_name(request.config)
        db_url = f"mysql://{settings.MYSQL_USER}:" \
                 f"{settings.MYSQL_PASSWORD}@" \
                 f"{settings.MYSQL_HOST}/"
        self.create_test_db(db_url, db_name)
        engine = create_engine(db_url + db_name)
        metadata.create_all(bind=engine)
        self.connection = engine.connect()
        self.transaction = self.connection.begin()
