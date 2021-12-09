from typing import List, Optional

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends, Request, Query

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.patient.schemas import PatientOutput
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor

router = APIRouter()


@router.get("/", response_model=List[PatientOutput], dependencies=[Depends(AuthRoute(Doctor))],
            description="Get all current patients of a doctor")
@inject
def get_patients_list(user: Doctor = Depends(get_user),
                      is_active: Optional[bool] = None,
                      uow: UnitOfWork = Depends(Provide['uow'])):
    patients = uow.patient.get_patients_of_doctor(user, is_active=is_active)
    return [PatientOutput.serialize_patient(pat) for pat in patients]
