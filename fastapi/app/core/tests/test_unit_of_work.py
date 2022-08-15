from pytest_mock import MockerFixture

from app.core.unit_of_work import UnitOfWork


def test_add_to_session(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    entity = mocker.Mock()
    uow.add(entity)
    db.session.add.assert_called()
    db.session.flush.assert_called()

def test_add_all_to_session(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    uow.add_all([mocker.Mock(), mocker.Mock()])
    db.session.add_all.assert_called()
    db.session.flush.assert_called()


def test_delete(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    uow.delete(mocker.Mock())
    db.session.delete.assert_called()


def test_rollback(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    uow.rollback()
    db.session.rollback.assert_called()


def test_flush(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    uow.flush()
    db.session.flush.assert_called()

def test_refresh(mocker: MockerFixture):
    db = mocker.MagicMock()
    uow = UnitOfWork(db)
    uow.refresh(mocker.Mock())
    db.session.refresh.assert_called()
