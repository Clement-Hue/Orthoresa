from .endpoints import doctor
from fastapi import APIRouter

router = APIRouter()
router.include_router(doctor.router, prefix="/doctors", tags=["doctors"])