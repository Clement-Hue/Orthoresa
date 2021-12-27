
from .endpoints.user import doctor, patient
from .endpoints import auth, user, setting
from fastapi import APIRouter


router = APIRouter(prefix='/api')
router.include_router(doctor.router, prefix="/doctors", tags=["doctors"])
router.include_router(patient.router, prefix="/patients", tags=["patients"])
router.include_router(auth.router, prefix="/auth", tags=["auth"])
router.include_router(user.router, prefix="/users", tags=["users"])
router.include_router(setting.router, prefix="/setting", tags=["setting"])
