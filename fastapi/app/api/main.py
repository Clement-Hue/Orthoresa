from fastapi import FastAPI

from app.api.routes import api_router
from app.core.containers import Container
from app.core.settings import settings

def create_app():
    container = Container()
    db = container.db()
    db.create_database()
    fastapi = FastAPI(title=settings.PROJECT_NAME)
    fastapi.container = container
    fastapi.include_router(api_router)
    return fastapi

fastapi = create_app()