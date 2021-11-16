from pytest_mock import MockerFixture

from app.core.unit_of_work import SQLAUnitOfWork


def test_close_session(mocker: MockerFixture):
    session = mocker.Mock()
    session_factory = mocker.Mock(return_value=session)
    uow = SQLAUnitOfWork(session_factory=session_factory)
    uow.__del__()
    session.close.assert_called()