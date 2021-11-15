from .endpoints import doctor
from fastapi import APIRouter

api_router = APIRouter()
api_router.include_router(doctor.router, prefix="/doctors", tags=["doctor"])