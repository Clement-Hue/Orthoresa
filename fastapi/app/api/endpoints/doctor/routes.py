from typing import List

from fastapi import APIRouter, Depends, status

from app.core.unit_of_work import UnitOfWork
from app.modules.user.doctor.service import DoctorService
from .schemas import DoctorOutput, DoctorRegistrationInput
from app.api.deps import get_unit_of_work, get_service

router = APIRouter()


@router.get('/', response_model=List[DoctorOutput], description="Get all doctors that are currently active", )
def get_active_doctors(uow: UnitOfWork = Depends(get_unit_of_work)):
    return uow.doctor.get_active_doctors()


@router.post('/', status_code=status.HTTP_201_CREATED, response_model=DoctorOutput,
             description="Register a doctor in the application", )
def register_doctor(input: DoctorRegistrationInput,
                    doctor_service: DoctorService = Depends(get_service(DoctorService))):
    return doctor_service.register_doctor(**input.dict())
