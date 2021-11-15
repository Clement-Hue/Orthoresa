import pytest
from fastapi.testclient import TestClient

from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.api.main import fastapi


@pytest.fixture()
def client(db: Session):
    fastapi.dependency_overrides[get_db] = lambda: db
    return TestClient(fastapi)