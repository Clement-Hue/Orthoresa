from fastapi import FastAPI

from app.api.router import api_router
from app.core.settings import Settings

app = FastAPI(title=Settings.PROJECT_NAME)
app.include_router(api_router)