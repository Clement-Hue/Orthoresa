from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError

from app.api.endpoints.exception_handlers import application_exception_handler, request_validation_handler
from app.api.endpoints.schemas import InvalidRequest
from app.api.routes import router
from app.core.exceptions import ApplicationException
from settings import settings
from app.persistences.database import create_database, SessionLocal


def create_app():
    create_database()
    fastapi = FastAPI(title=settings.PROJECT_NAME, description="Private api of Orthoresa",
                      version="1.0",
                      openapi_tags=[
                          {"name": "doctors",
                           "description": "Get infos and manage doctors"
                           }
                      ])
    fastapi.database_session = SessionLocal
    fastapi.include_router(router, responses={422: {"model": InvalidRequest},
                                              400: {'model': InvalidRequest},
                                              })
    fastapi.add_exception_handler(RequestValidationError, request_validation_handler)
    fastapi.add_exception_handler(ApplicationException, application_exception_handler)
    return fastapi


fastapi = create_app()
