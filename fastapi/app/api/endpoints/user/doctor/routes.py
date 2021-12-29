from typing import List, Optional

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends, status, Query

from app.core.commands import CommandBus
from app.core.unit_of_work import UnitOfWork
from app.modules.user import RegisterDoctor
from app.api.endpoints.user.schemas import UserOutput
from app.api.endpoints.user.doctor.schemas import DoctorRegistrationInput

router = APIRouter()


@router.get('/', response_model=List[UserOutput], description="Get all doctors" )
@inject
async def get_doctors(uow: UnitOfWork = Depends(Provide['uow']),
                is_active: Optional[bool] = Query(None, description="Return active or non active doctors"),
                ):
    return await uow.doctor.get_doctors(is_active=is_active)


@router.post('/', status_code=status.HTTP_201_CREATED, response_model=UserOutput,
             description="Register a doctor in the application", responses={
        400: {"description": "The email already exists"},
    })
@inject
async def register_doctor(input: DoctorRegistrationInput,
                    bus: CommandBus = Depends(Provide['command_bus'])):
    return await bus.dispatch(RegisterDoctor(**input.dict()))
