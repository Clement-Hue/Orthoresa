from typing import List

from fastapi import APIRouter, Depends, status

from app.core.interfaces import UnitOfWork
from app.modules.user.doctor.service import DoctorService
from ..schemas import UserOutput, UserInput
from app.api.deps import get_unit_of_work, get_service

router = APIRouter()


@router.get('/', response_model=List[UserOutput], description="Get all doctors that are currently active", )
def get_active_doctors(uow: UnitOfWork = Depends(get_unit_of_work)):
    return uow.doctor.get_active_doctors()


@router.post('/', status_code=status.HTTP_201_CREATED, response_model=UserOutput,
             description="Register a doctor in the application", )
def register_doctor(input: UserInput,
                    doctor_service: DoctorService = Depends(get_service(DoctorService))):
    with doctor_service.uow:
        return doctor_service.register_doctor(**input.dict())
