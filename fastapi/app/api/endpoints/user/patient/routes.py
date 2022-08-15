from typing import List, Optional

from fastapi import APIRouter, Depends, Query
from pydantic import constr

from app.api.deps import get_user, AuthRoute
from app.api.endpoints.user.patient.schemas import PatientOutput, PatientRegistrationInput, PatientCreationInput, \
    ChangePatientInfoInput
from app.api.endpoints.user.schemas import UserOutput
from app.core.utils import sort_by_type
from app.core.exceptions import Forbidden, DontOwnPatient
from app.core.unit_of_work import uow
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User
from app.modules.user.patient import service
from app.modules.user.patient.models import Patient

router = APIRouter()


@router.get("/", response_model=List[PatientOutput], dependencies=[Depends(AuthRoute(Doctor))],
            description=" Get all patients of the authenticated doctor. "
                        "This endpoint is only available for  <code>authenticated:doctor</code>",
            responses={403: {"description": "Forbidden if not a doctor"}})
def get_all_patients(doctor: Doctor = Depends(get_user),
                     is_active: Optional[bool] = Query(None, description="Return active or non active patients"),
                     sort_by: Optional[sort_by_type(["firstname", "lastname", "email"])] = Query(None, description="Return list of patient ordered")
                     ):
    patients = uow.user.patient.get_all(doctor=doctor, is_active=is_active, sort_by=sort_by)
    return [PatientOutput.serialize(pat, doctor=doctor) for pat in patients]


@router.get("/{patient_id}", response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
            description="Get patient information. "
                        "This endpoint is only available for  <code>authenticated:doctor</code>",
            responses={403: {"description": "Forbidden if not a doctor or not the patient's doctor"}})
def get_patient(patient_id: int, doctor: Doctor = Depends(get_user)):
    patient = uow.user.patient.get_by_pk(patient_id)
    if not doctor.own_patient(patient):
        raise DontOwnPatient()
    return PatientOutput.serialize(patient, doctor=doctor)


@router.post('/', status_code=201, response_model=UserOutput,
             description="Register a patient in the application", responses={
        400: {"description": "The email already exists"},
        404: {"description": "The doctor doesn't exist"}
    })
def register_patient(data: PatientRegistrationInput):
    data = data.dict()
    doctor: Doctor = uow.user.doctor.get_by_pk(data.pop("doctor"))
    return service.register_patient(doctor=doctor, **data)


@router.post('/create', status_code=201, response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
             description="Register a patient in the application for the current "
                         "authenticated doctor, the password is generated . An email is sent "
                         "to the patient with the generated password. This endpoint is only available for  "
                         "<code>authenticated:doctor</code>",
             responses={
                 400: {"description": "The email already exists"},
                 403: {"description": "Forbidden if not a doctor"}
             })
def create_patient(data: PatientCreationInput, doctor: Doctor = Depends(get_user)):
    patient = service.create_patient(doctor=doctor, **data.dict())
    return PatientOutput.serialize(patient, doctor=doctor)


@router.patch('/{patient_id}', response_model=PatientOutput, dependencies=[Depends(AuthRoute(Doctor))],
              description="Change patient information. This endpoint is only available for  "
                          "<code>authenticated:doctor</code>",
              responses={
                  400: {"description": "The email already exists"},
                  403: {"description": "Forbidden if not a doctor or not the patient's doctor"},
                  404: {"description": "If the patient doesn't exist"},
              })
def change_patient_info(data: ChangePatientInfoInput, patient_id: int, doctor: Doctor = Depends(get_user)):
    patient: Patient = uow.user.patient.get_by_pk(patient_id)
    if not doctor.own_patient(patient):
        raise DontOwnPatient()
    data = data.dict(exclude_none=True)
    service.change_patient_info(patient=patient,doctor=doctor,
                                firstname=data.get("firstname", patient.get_doctor_details(doctor).firstname),
                                lastname=data.get("lastname", patient.get_doctor_details(doctor).lastname),
                                rdv_duration=data.get("rdv_duration", patient.get_doctor_details(doctor).rdv_duration),
                                )
    return PatientOutput.serialize(patient, doctor=doctor)


@router.post("/{patient_id}/activate", dependencies=[Depends(AuthRoute(Doctor))],
             status_code=204, description="Activate a patient who has registered in the application for "
                                          "the authenticated doctor and send him an email. This endpoint is only "
                                          "available for <code>authenticated:doctor</code>. ", responses={
        400: {"description": "The patient is already activate"},
        404: {"description": "The patient doesn't exist"},
        403: {"description": "Forbidden if not a doctor or not the patient's doctor"}
    })
def activate_patient(patient_id: int, user: User = Depends(get_user)):
    patient = uow.user.patient.get_by_pk(patient_id)
    if not user.own_patient(patient):
        raise DontOwnPatient()
    return service.activate_patient(patient=patient)
