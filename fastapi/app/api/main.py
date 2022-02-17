import socketio
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from starlette.middleware.base import BaseHTTPMiddleware

from app.api.endpoints.schemas import InvalidRequest
from app.api.middlewares import application_exception_handler, request_validation_handler, open_connexion
from app.api.routes import router
from app.core.exceptions import ApplicationException
from settings import settings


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
                      ])
    fastapi.include_router(router, responses={422: {"model": InvalidRequest}})
    fastapi.add_exception_handler(RequestValidationError, request_validation_handler)
    fastapi.add_exception_handler(ApplicationException, application_exception_handler)
    fastapi.add_middleware(BaseHTTPMiddleware, dispatch=open_connexion)
    fastapi.sio = socketio.AsyncServer(async_mode="asgi")
    fastapi.mount("/sio", socketio.ASGIApp(fastapi.sio))
    return fastapi


fastapi = create_app()
