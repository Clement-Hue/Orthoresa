from typing import List

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends

from app.api.deps import get_user, DoctorRoute
from app.api.endpoints.user.patient.schemas import PatientOutput
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor

router = APIRouter()

@router.get("/", response_model=List[PatientOutput] , dependencies=[Depends(DoctorRoute())])
@inject
def get_active_patients_list(user: Doctor = Depends(get_user),
                             uow: UnitOfWork = Depends(Provide['uow'])):
    patients = uow.patient.get_active_patients_of_doctor(user)
    return [{"id": pat.id,
             "is_active": pat.is_active,
             "phone_number": pat.phone_number,
             "firstname": pat.firstname,
             "lastname": pat.lastname,
             "email": pat.email,
             "rdv_duration": pat.details.rdv_duration,
             "pseudo": pat.details.pseudo} for pat in patients]