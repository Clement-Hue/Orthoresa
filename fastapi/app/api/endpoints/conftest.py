import pytest
from fastapi.testclient import TestClient
from pytest_mock import MockerFixture

from sqlalchemy.orm import Session

from app.api.main import fastapi


@pytest.fixture()
def client(db: Session, mocker: MockerFixture):
    mocker.patch("app.core.unit_of_work.SessionLocal", db) # patch sqla session
    return TestClient(fastapi)