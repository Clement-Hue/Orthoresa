from typing import List, Optional

from fastapi import APIRouter, Depends, Query

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.patient.schemas import PatientOutput, PatientRegistrationInput, PatientCreationInput, \
    ChangePatientInfoInput
from app.core.exceptions import Forbidden
from app.core.unit_of_work import uow
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient import service

router = APIRouter()


@router.get("/", response_model=List[PatientOutput], dependencies=[Depends(AuthRoute(Doctor))],
            description=" Get all patients of the authenticated doctor. "
                        "This endpoint is only available for  <code>authenticated:doctor</code>",
            responses={403: {"description": "Forbidden if not a doctor"}})
def get_all_patients(user: Doctor = Depends(get_user),
                     is_active: Optional[bool] = Query(None, description="Return active or non active patients")):
    patients = uow.patient.get_patients_of_doctor(user, is_active=is_active)
    return [PatientOutput.serialize_patient(pat) for pat in patients]


@router.post('/', status_code=201, response_model=PatientOutput,
             description="Register a patient in the application", responses={
        400: {"description": "The email already exists"},
        404: {"description": "The doctor doesn't exist"}
    })
def register_patient(input: PatientRegistrationInput):
    input = input.dict()
    doctor: Doctor = uow.doctor.get_by_pk(input.pop("doctor"))
    patient = service.register_patient(doctor=doctor, **input)
    return PatientOutput.serialize_patient(patient)


@router.post('/create', status_code=201, response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
             description="Register a patient in the application for the current "
                         "authenticated doctor, the password is generated . An email is sent "
                         "to the patient with the generated password. This endpoint is only available for  <code>authenticated:doctor</code>",
             responses={
                 400: {"description": "The email already exists"},
                 403: {"description": "Forbidden if not a doctor"}
             })
def create_patient(input: PatientCreationInput, doctor: Doctor = Depends(get_user)):
    patient = service.create_patient(doctor=doctor, **input.dict())
    return PatientOutput.serialize_patient(patient)


@router.patch('/{patient_id}', response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
              description="Change patient information. This endpoint is only available for  <code>authenticated:doctor</code>",
              responses={
                  400: {"description": "The email already exists"},
                  403: {"description": "Forbidden if not a doctor or not the patient's doctor"},
                  404: {"description": "If the patient doesn't exist"},
              })
def change_patient_info(input: ChangePatientInfoInput, patient_id: int, user: User = Depends(get_user)):
    patient = uow.patient.get_by_pk(patient_id)
    if not user.own_patient(patient):
        raise Forbidden()
    input = input.dict(exclude_none=True)
    service.change_patient_info(patient=patient, firstname=input.get("firstname", patient.firstname),
                                lastname=input.get("lastname", patient.lastname),
                                email=input.get("email", patient.email),
                                phone_number=input.get("phone_number", patient.phone_number),
                                rdv_duration=input.get("rdv_duration", patient.details.rdv_duration),
                                pseudo=input.get("pseudo", patient.details.pseudo))
    return PatientOutput.serialize_patient(patient)


@router.post("/{patient_id}/activate", dependencies=[Depends(AuthRoute(Doctor))],
             status_code=204, description="Activate a patient who has registered in the application for "
                                          "the authenticated doctor and send him an email. This endpoint is only available for  "
                                          "<code>authenticated:doctor</code>. ", responses={
        400: {"description": "The patient is already activate"},
        404: {"description": "The patient doesn't exist"},
        403: {"description": "Forbidden if not a doctor or not the patient's doctor"}
    })
def activate_patient(patient_id: int, user: User = Depends(get_user)):
    patient = uow.patient.get_by_pk(patient_id)
    if not user.own_patient(patient):
        raise Forbidden()
    pat = service.activate_patient(patient=patient)
    return pat
