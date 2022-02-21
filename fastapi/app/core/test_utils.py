from contextlib import contextmanager
from typing import Optional, List

import uvicorn
import asyncio

import pytest
from fastapi import FastAPI
from fastapi.openapi.models import Response
from sqlalchemy.orm import Session

from app.api.sockets import sio
from app.api.main import fastapi


def has_type_error(res: Response, type: str, field: str = None):
    data = res.json()
    return any(
        type == err["type"] and field == err.get("field", None)
        for err in data["errors"]
    )


def has_message_error(res: Response, message: str, field: str = None):
    data = res.json()
    return any(
        message == err["message"] and field == err.get("field", None)
        for err in data["errors"]
    )


@contextmanager
def not_raises(exception):
    try:
        yield
    except exception:
        raise pytest.fail(f"DID RAISE {exception}")


class DBTest:
    def __init__(self, sqla_session):
        self.session: Session = sqla_session

    def commit(self):
        self.session.commit()

    def get_all(self, model):
        self.session.expire_all()
        return self.session.query(model).all()

    def get_last(self, model):
        self.session.expire_all()
        return self.session.query(model).first()

    def delete(self, entity):
        self.session.delete(entity)
        self.session.commit()

    def get(self, model, pk):
        self.session.expire_all()
        return self.session.query(model).get(pk)

    def refresh(self, entity):
        self.session.refresh(entity)
        
@contextmanager
def custom_route(*args, **kwargs):
    """
    Create a custom route for test and remove it at the end
    """
    fastapi.add_api_route(*args, **kwargs)
    yield
    del fastapi.router.routes[-1]

