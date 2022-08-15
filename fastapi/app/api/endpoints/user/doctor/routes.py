from typing import List, Optional

from fastapi import APIRouter, status, Query

from app.api.endpoints.user.doctor.schemas import DoctorRegistrationInput
from app.api.endpoints.user.schemas import UserOutput
from app.core.unit_of_work import uow
from app.modules.user.doctor import service

router = APIRouter()


@router.get('/', response_model=List[UserOutput], description="Get all doctors")
def get_doctors(is_active: Optional[bool] = Query(None, description="Return active or non active doctors"),
                ):
    return uow.user.doctor.get_all(is_active=is_active).all()


@router.post('/', status_code=status.HTTP_201_CREATED, response_model=UserOutput,
             description="Register a doctor in the application", responses={
        400: {"description": "The email already exists"},
    })
def register_doctor(data: DoctorRegistrationInput):
    return service.register_doctor(**data.dict())
