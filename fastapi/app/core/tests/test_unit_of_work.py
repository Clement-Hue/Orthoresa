from pytest_mock import MockerFixture

from app.core.unit_of_work import UnitOfWork
from fast_alchemy.persistence.database import db


def test_add_to_session(mocker: MockerFixture):
    add = mocker.patch.object(db.session, "add")
    flush = mocker.patch.object(db.session, "flush")
    uow = UnitOfWork()
    entity = mocker.Mock()
    uow.add(entity)
    add.assert_called()
    flush.assert_called()


def test_delete(mocker: MockerFixture):
    delete = mocker.patch.object(db.session, "delete")
    uow = UnitOfWork()
    uow.delete(mocker.Mock())
    delete.assert_called()


def test_rollback(mocker: MockerFixture):
    rollback = mocker.patch.object(db.session, "rollback")
    uow = UnitOfWork()
    uow.rollback()
    rollback.assert_called()


def test_flush(mocker: MockerFixture):
    flush = mocker.patch.object(db.session, "flush")
    uow = UnitOfWork()
    uow.flush()
    flush.assert_called()
