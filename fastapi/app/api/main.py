import socketio
from app.core.globals import local_event_bus, config
from fast_alchemy.event_bus.middlewares import EventBusMiddleware
from fast_alchemy.persistence.middlewares import DatabaseMiddleware, AutocommitMiddleware
from fastapi import FastAPI
from starlette.middleware.cors import CORSMiddleware

from app.api.sockets import sio
from fastapi.exceptions import RequestValidationError

from app.api.endpoints.schemas import InvalidRequest
from app.api.middlewares import application_exception_handler, request_validation_handler
from app.api.routes import router
from app.core.exceptions import ApplicationException
from app.core.globals import db
from app.core.utils import autoload


def create_app():
    fastapi = FastAPI(title=config["project_name"].get(str), description="Private api of Orthoresa",
                      version="1.0",
                      openapi_tags=[
                          {"name": "doctors",
                           "description": "Get info and manage doctors"
                           },
                          {"name": "patients",
                           "description": "Get info and manage patients"
                           },
                          {"name": "auth",
                           "description": "Authentication management"
                           },
                          {"name": "users",
                           "description": "Get and change user's information"
                           },
                          {"name": "settings",
                           "description": "Setting of doctor"
                           },
                          {"name": "absences",
                           "description": "Get and manage absences"
                           },
                          {"name": "rendez-vous",
                           "description": "Get and manage rendez-vous"
                           },
                          {"name": "reservations",
                           "description": "Get and manage reservations made by the patients"
                           },
                          {"name": "mails",
                           "description": "Get and manage mails sent to the patients"
                           },
                      ])
    fastapi.include_router(router, responses={422: {"model": InvalidRequest}})
    fastapi.add_exception_handler(RequestValidationError, request_validation_handler)
    fastapi.add_exception_handler(ApplicationException, application_exception_handler)
    fastapi.add_middleware(AutocommitMiddleware, db=db)
    fastapi.add_middleware(EventBusMiddleware, buses=[local_event_bus])
    fastapi.add_middleware(DatabaseMiddleware, db=db)
    fastapi.add_middleware(CORSMiddleware, allow_origins=config["global"]["cors_origin"].get(list),
                           allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
    fastapi.mount("/sio", socketio.ASGIApp(sio))
    return fastapi


autoload()
fastapi = create_app()
