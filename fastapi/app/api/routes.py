from fastapi import APIRouter

from . import auth, mail, reservation, setting, user
from app.api.events import absence, rendez_vous
from .user import doctor, patient

router = APIRouter(prefix='/api')
router.include_router(doctor.router, prefix="/doctors", tags=["doctors"])
router.include_router(patient.router, prefix="/patients", tags=["patients"])
router.include_router(auth.router, prefix="/auth", tags=["auth"])
router.include_router(user.router, prefix="/users", tags=["users"])
router.include_router(setting.router, prefix="/settings", tags=["settings"])
router.include_router(absence.router, prefix="/absences", tags=["absences"])
router.include_router(rendez_vous.router, prefix="/rendez-vous", tags=["rendez-vous"])
router.include_router(reservation.router, prefix="/reservations", tags=["reservations"])
router.include_router(mail.router, prefix="/mails", tags=["mails"])
