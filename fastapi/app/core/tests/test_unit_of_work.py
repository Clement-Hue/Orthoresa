from pytest_mock import MockerFixture

from app.persistences.repositories.unit_of_work import SQLAUnitOfWork


def test_close_session(mocker: MockerFixture):
    session = mocker.Mock()
    uow = SQLAUnitOfWork(session=session)
    uow.__del__()
    session.close.assert_called()