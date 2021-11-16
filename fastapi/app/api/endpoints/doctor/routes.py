from typing import List

from fastapi import APIRouter, Depends

from app.core.unit_of_work import SQLAUnitOfWork, UnitOfWork
from .schemas import DoctorOutput

router = APIRouter()

@router.get('/', response_model=List[DoctorOutput], description="Get all doctors that are currently active",)
def get_active_doctors():
    uow = SQLAUnitOfWork()
    return uow.doctor.get_active_doctors()