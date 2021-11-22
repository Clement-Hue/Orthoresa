from typing import List

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends, status

from app.core.container import Container
from app.core.interfaces import UnitOfWork
from app.modules.user.doctor.service import DoctorService
from ..schemas import UserOutput, UserInput
from app.api.deps import get_service

router = APIRouter()


@router.get('/', response_model=List[UserOutput], description="Get all doctors that are currently active", )
@inject
def get_active_doctors(uow: UnitOfWork = Depends(Provide[Container.uow]) ):
    return uow.doctor.get_active_doctors()


@router.post('/', status_code=status.HTTP_201_CREATED, response_model=UserOutput,
             description="Register a doctor in the application", )
@inject
def register_doctor(input: UserInput,
                    doctor_service: DoctorService = Depends(Provide[Container.doctor_service])):
    return doctor_service.register_doctor(**input.dict())
