from dependency_injector.wiring import Provide
from fastapi.params import Depends

from .endpoints.user import doctor, patient
from .endpoints import auth, user
from fastapi import APIRouter


router = APIRouter(prefix='/api')
router.include_router(doctor.router, prefix="/doctors", tags=["doctors"])
router.include_router(patient.router, prefix="/patients", tags=["patients"])
router.include_router(auth.router, prefix="/auth", tags=["auth"])
router.include_router(user.router, prefix="/user", tags=["user"])
