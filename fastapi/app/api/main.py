from fastapi import FastAPI

from app.api.router import api_router
from app.core.settings import Settings

fastapi = FastAPI(title=Settings().PROJECT_NAME)
fastapi.include_router(api_router)