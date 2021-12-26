from typing import List, Optional

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends, Query

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.patient.schemas import PatientOutput, PatientRegistrationInput
from app.api.endpoints.user.schemas import UserOutput
from app.core.commands import CommandBus
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor
from app.modules.user.patient.commands import ActivatePatient, RegisterPatient

router = APIRouter()


@router.get("/", response_model=List[PatientOutput], dependencies=[Depends(AuthRoute(Doctor))],
            description=" Get all patients of the authenticated doctor. "
            "This endpoint is only available for  <code>authenticated:doctor</code>",
            responses={403: {"description": "Forbidden if not a doctor"}})
@inject
def get_patients(user: Doctor = Depends(get_user),
                      is_active: Optional[bool] = Query(None, description="Return active or non active patients"),
                      uow: UnitOfWork = Depends(Provide['uow'])):
    patients = uow.patient.get_patients_of_doctor(user, is_active=is_active)
    return [PatientOutput.serialize_patient(pat) for pat in patients]

@router.post("/{patient_id}/activate", dependencies=[Depends(AuthRoute(Doctor))],
             status_code=204, description="Activate a patient who has registered in the application for "
                         "the authenticated doctor and send him an email. This endpoint is only available for  "
                         "<code>authenticated:doctor</code>. ", responses={
        400: {"description": "The patient is already activate"},
        404: {"description": "The patient doesn't exist"},
        403: {"description": "Forbidden if not a doctor"}
    })
@inject
def activate_patient(patient_id: int, bus: CommandBus = Depends(Provide['command_bus']),
                        uow: UnitOfWork = Depends(Provide['uow'])):
    patient = uow.user.get_user(patient_id)
    return bus.dispatch(ActivatePatient(patient=patient))


@router.post('/', status_code=201, response_model=PatientOutput,
             description="Register a patient in the application", responses={
        400: {"description": "The email already exists"},
        404: {"description": "The doctor doesn't exist"}
    })
@inject
def register_patient(input: PatientRegistrationInput, bus: CommandBus = Depends(Provide["command_bus"]),
                     uow: UnitOfWork = Depends(Provide['uow'])):
    input = input.dict()
    doctor: Doctor = uow.doctor.get_doctor(input.pop("doctor"))
    patient = bus.dispatch(RegisterPatient(doctor=doctor, **input))
    return PatientOutput.serialize_patient(patient)
