import pytest
from fastapi.testclient import TestClient

from sqlalchemy.orm import Session

from app.api.main import fastapi
from app.core.unit_of_work import SQLAUnitOfWork


@pytest.fixture()
def client(db: Session):
    uow = SQLAUnitOfWork(session_factory=db)
    fastapi.container.unit_of_work.override(uow)
    return TestClient(fastapi)