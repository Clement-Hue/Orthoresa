from typing import List, Optional

from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends, Query

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.patient.schemas import PatientOutput, PatientRegistrationInput, PatientCreationInput, \
    ChangePatientInfoInput
from app.core.commands import CommandBus
from app.core.exceptions import NotFoundPatient, Forbidden
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor
from app.modules.user.patient.commands import ActivatePatient, RegisterPatient, CreatePatient, ChangePatientInfo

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

@router.post('/create', status_code=201, response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
             description="Register a patient in the application for the current "
                         "authenticated doctor, the password is generated . An email is sent "
                         "to the patient with the generated password. This endpoint is only available for  <code>authenticated:doctor</code>", responses={
        400: {"description": "The email already exists"},
        403: {"description": "Forbidden if not a doctor"}
    })
@inject
def create_patient(input: PatientCreationInput, bus: CommandBus = Depends(Provide["command_bus"]),
                     doctor: Doctor = Depends(get_user)):
    patient = bus.dispatch(CreatePatient(doctor=doctor, **input.dict()))
    return PatientOutput.serialize_patient(patient)


@router.patch('/{patient_id}',  response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
              description="Change patient information. This endpoint is only available for  <code>authenticated:doctor</code>", responses={
        400: {"description": "The email already exists"},
        403: {"description": "Forbidden if not a doctor or not the patient's doctor"},
        404: {"description": "If the patient doesn't exist or doesn't belong to the current doctor"},
    })
@inject
def change_patient_info(input: ChangePatientInfoInput, patient_id: int, bus: CommandBus = Depends(Provide["command_bus"]),
                        doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide['uow'])):
    pat = uow.patient.get_patient(patient_id)
    if pat.details.doctor != doctor:
        raise Forbidden()
    bus.dispatch(ChangePatientInfo(patient=pat, **input.dict()))
    return PatientOutput.serialize_patient(pat)



@router.post("/{patient_id}/activate", dependencies=[Depends(AuthRoute(Doctor))],
             status_code=204, description="Activate a patient who has registered in the application for "
                                          "the authenticated doctor and send him an email. This endpoint is only available for  "
                                          "<code>authenticated:doctor</code>. ", responses={
        400: {"description": "The patient is already activate"},
        404: {"description": "The patient doesn't exist"},
        403: {"description": "Forbidden if not a doctor or not the patient's doctor"}
    })
@inject
def activate_patient(patient_id: int, bus: CommandBus = Depends(Provide['command_bus']),
                     doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide['uow'])):
    patient = uow.patient.get_patient(patient_id)
    if patient.details.doctor != doctor:
        raise Forbidden()
    return bus.dispatch(ActivatePatient(patient=patient))
