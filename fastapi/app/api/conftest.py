import pytest
from fastapi.testclient import TestClient

from app.api.deps import get_unit_of_work
from app.api.main import fastapi
from app.core.interfaces import TestSession


@pytest.fixture()
def client(db: TestSession):
    fastapi.dependency_overrides[get_unit_of_work] = lambda: db.get_unit_of_work()
    return TestClient(fastapi)
