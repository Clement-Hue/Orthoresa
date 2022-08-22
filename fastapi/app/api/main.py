import logging, socketio

from app.core.globals import local_event_bus
from settings import config
from fast_sqlalchemy.event_bus.middlewares import EventBusMiddleware
from fast_sqlalchemy.persistence.middlewares import DatabaseMiddleware, AutocommitMiddleware
from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware

from app.api.sockets import sio
from fastapi.exceptions import RequestValidationError

from app.api.schemas import InvalidRequest
from app.api.middlewares import application_exception_handler, request_validation_handler
from app.api.routes import router
from app.core.exceptions import ApplicationException
from app.core.globals import db

logger = logging.getLogger(__name__)


def create_app():
    app = FastAPI(title=config.get("project_name"),
                      description=config.get("description"),
                      version="1.0",
                      openapi_tags=config.get("openapi_tags"))
    app.include_router(router, responses={422: {"model": InvalidRequest}})
    app.add_exception_handler(RequestValidationError, request_validation_handler)
    app.add_exception_handler(ApplicationException, application_exception_handler)
    app.add_middleware(AutocommitMiddleware, db=db)
    app.add_middleware(EventBusMiddleware, buses=[local_event_bus])
    app.add_middleware(DatabaseMiddleware, db=db)
    app.add_middleware(CORSMiddleware, allow_origins=config.get("global.cors_origin"),
                           allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
    app.mount("/sio", socketio.ASGIApp(sio))
    return app


fastapi = create_app()
