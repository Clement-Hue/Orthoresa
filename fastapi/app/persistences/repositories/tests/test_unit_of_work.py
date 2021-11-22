from sqlite3 import SQLITE_ALTER_TABLE

import pytest
from pytest_mock import MockerFixture
from sqlalchemy.exc import InvalidRequestError

from app.conftest import SQLATestSession
from app.core.interfaces import TestSession
from app.core.utils import not_raises
from app.persistences.repositories.unit_of_work import SQLAUnitOfWork


def test_close_session(mocker: MockerFixture):
    session = mocker.Mock()
    session_factory = mocker.Mock(return_value=session)
    uow = SQLAUnitOfWork(session_factory=session_factory)
    uow.__del__()
    session.close.assert_called()

def test_commit_context_manager(mocker: MockerFixture):
    session = mocker.Mock()
    session_factory = mocker.Mock(return_value=session)
    uow = SQLAUnitOfWork(session_factory=session_factory)
    with uow:
        pass
    session.commit.ssert_called()


def test_not_commit_when_exception(mocker: MockerFixture):
    session = mocker.Mock()
    session_factory = mocker.Mock(return_value=session)
    uow = SQLAUnitOfWork(session_factory=session_factory)
    try:
        with uow:
            raise Exception()
    except:
        session.commit.assert_not_called()
        session.rollback.assert_called()

