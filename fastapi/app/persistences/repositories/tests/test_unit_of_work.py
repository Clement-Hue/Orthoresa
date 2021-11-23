from pytest_mock import MockerFixture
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


def test_not_commit_when_exception_context_manager(mocker: MockerFixture):
    session = mocker.Mock()
    session_factory = mocker.Mock(return_value=session)
    uow = SQLAUnitOfWork(session_factory=session_factory)
    try:
        with uow:
            raise Exception()
    except:
        session.commit.assert_not_called()
        session.rollback.assert_called()

