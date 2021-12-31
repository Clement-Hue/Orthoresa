from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from starlette.middleware.base import BaseHTTPMiddleware

from app.api.middlewares import application_exception_handler, request_validation_handler, open_connexion
from app.api.endpoints.schemas import InvalidRequest
from app.api.routes import router
from app.core.container import Container
from app.core.exceptions import ApplicationException
from settings import settings


def create_app():
    container = Container()
    db = container.db()
    db.create_database()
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
    fastapi.container = container
    fastapi.include_router(router, responses={422: {"model": InvalidRequest}})
    fastapi.add_exception_handler(RequestValidationError, request_validation_handler)
    fastapi.add_exception_handler(ApplicationException, application_exception_handler)
    fastapi.add_middleware(BaseHTTPMiddleware, dispatch=open_connexion)
    return fastapi


fastapi = create_app()

