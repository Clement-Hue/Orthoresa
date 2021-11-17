from fastapi import FastAPI

from app.api.routes import api_router
from settings import settings
from app.repositories.database import create_database

def create_app():
    create_database()
    fastapi = FastAPI(title=settings.PROJECT_NAME)
    fastapi.include_router(api_router)
    return fastapi

fastapi = create_app()