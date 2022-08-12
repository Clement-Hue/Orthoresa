from fast_alchemy.event_bus import local_event_bus
from fast_alchemy.event_bus.middleware import EventBusMiddleware
from fast_alchemy.persistence.middleware import DatabaseMiddleware
from fastapi import FastAPI
import socketio
from starlette.middleware.cors import CORSMiddleware

from app.api.sockets import sio
from fastapi.exceptions import RequestValidationError
from starlette.middleware.base import BaseHTTPMiddleware

from app.api.endpoints.schemas import InvalidRequest
from app.api.middlewares import application_exception_handler, request_validation_handler, request_autocommit
from app.api.routes import router
from app.core.exceptions import ApplicationException
from settings import settings, url


def create_app():
    fastapi = FastAPI(title=settings.PROJECT_NAME, description="Private api of Orthoresa",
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
    fastapi.add_middleware(BaseHTTPMiddleware, dispatch=request_autocommit)
    fastapi.add_middleware(EventBusMiddleware, buses=[local_event_bus])
    fastapi.add_middleware(DatabaseMiddleware, url=url)
    fastapi.add_middleware(CORSMiddleware, allow_origins=settings.CORS_ORIGIN,
                           allow_credentials=True, allow_methods=["*"], allow_headers=["*"])
    fastapi.mount("/sio", socketio.ASGIApp(sio))
    return fastapi


fastapi = create_app()
