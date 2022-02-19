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
        
class UvicornTestServer(uvicorn.Server):
    """Uvicorn test server

    Usage:
        @pytest.fixture
        async def start_stop_server():
            server = UvicornTestServer()
            await server.up()
            yield
            await server.down()
    """

    def __init__(self, app: FastAPI = fastapi, host: str = '127.0.0.1', port: int = 8000):
        """Create a Uvicorn test server

        Args:
            app (FastAPI, optional): the FastAPI app. Defaults to main.app.
            host (str, optional): the host ip. Defaults to '127.0.0.1'.
            port (int, optional): the port. Defaults to PORT.
        """
        self._startup_done = asyncio.Event()
        sio.eio.start_service_task = False
        super().__init__(config=uvicorn.Config(app, host=host, port=port,
                                               log_level="warning"))

    async def startup(self, sockets: Optional[List] = None) -> None:
        """Override uvicorn startup"""
        await super().startup(sockets=sockets)
        self.config.setup_event_loop()
        self._startup_done.set()

    async def up(self) -> None:
        """Start up server asynchronously"""
        self._serve_task = asyncio.create_task(self.serve())
        await self._startup_done.wait()

    async def down(self) -> None:
        """Shut down server asynchronously"""
        self.should_exit = True
        await self._serve_task


@contextmanager
def custom_route(*args, **kwargs):
    """
    Create a custom route for test and remove it at the end
    """
    fastapi.add_api_route(*args, **kwargs)
    yield
    del fastapi.router.routes[-1]

async def has_received_data(sio ,event="message", timeout=1):
    future = asyncio.get_event_loop().create_future()
    @sio.on(event)
    def custom_event(data):
        future.set_result(data)
    await asyncio.wait_for(future, timeout=timeout)
    return future.result()
