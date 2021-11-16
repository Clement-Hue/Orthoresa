from fastapi import FastAPI

from app.api.routes import api_router
from app.core.settings import settings
from app.repositories.orm import metadata
from app.repositories.orm.session import engine

fastapi = FastAPI(title=settings.PROJECT_NAME)
fastapi.include_router(api_router)
metadata.create_all(bind=engine)