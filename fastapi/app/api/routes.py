from .endpoints.user import doctor
from .endpoints import auth
from fastapi import APIRouter

router = APIRouter(prefix='/api')
router.include_router(doctor.router, prefix="/doctors", tags=["doctors"])
router.include_router(auth.router, prefix="/auth", tags=["auth"])
