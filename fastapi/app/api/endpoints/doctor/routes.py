from typing import List

from dependency_injector.wiring import inject, Provide
from app.core.containers import Container
from fastapi import APIRouter, Depends

from app.core.unit_of_work import UnitOfWork
from .schemas import DoctorOutput

router = APIRouter()

@router.get('/', response_model=List[DoctorOutput], description="Get all doctors that are currently active",)
@inject
def get_active_doctors(uow: UnitOfWork = Depends(Provide[Container.unit_of_work])):
    return uow.doctor.get_active_doctors()