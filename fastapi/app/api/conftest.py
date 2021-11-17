import pytest
from fastapi.testclient import TestClient

from sqlalchemy.orm import Session

from app.api.deps import get_unit_of_work
from app.api.main import fastapi
from app.core.unit_of_work import SQLAUnitOfWork


@pytest.fixture()
def client(db: Session):
    uow = SQLAUnitOfWork(session_factory=db)
    fastapi.dependency_overrides[get_unit_of_work] = lambda : uow
    return TestClient(fastapi)