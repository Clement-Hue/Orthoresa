from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, Query

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.reservation.schemas import ReservationOutput, ReservationInput, CancelReservationInput
from app.core.exceptions import DontOwnDoctor
from app.core.unit_of_work import uow
from app.modules.user.patient.models import Patient
from app.modules.events.rendez_vous import service as rdv_service
from app.modules.user.doctor import service as doctor_service

router = APIRouter()


@router.get("/", response_model=List[ReservationOutput],
            dependencies=[Depends(AuthRoute(Patient))],
            description="Get all reservations of a patient. This endpoint is available for an "
                        "<code>authenticated:patient</code>",
            responses={
                403: {"description": "If not a patient"},
            }
            )
def get_all_reservations(start: datetime = Query(None, description="Return absences ending after this date"),
                         end: datetime = Query(None, description="Return absences starting before this date"),
                         patient: Patient = Depends(get_user)):
    list_rdv = uow.event.rendez_vous.get_all(patient=patient, start=start, end=end)
    return [ReservationOutput.serialize(rdv) for rdv in list_rdv]


@router.post("/", response_model=ReservationOutput, status_code=201,
             dependencies=[Depends(AuthRoute(Patient))],
             description="Make a reservation to the patient's doctor. This endpoint is available for an "
                         "<code>authenticated:patient</code>",
             responses={
                 403: {"description": "If not a patient or not a doctor of the patient"},
                 400: {"description": "If the reservation overlap another event"},
             })
def make_reservation(data: ReservationInput, patient: Patient = Depends(get_user)):
    doctor = uow.user.doctor.get_by_pk(data.doctor)
    if not patient.own_doctor(doctor):
        raise DontOwnDoctor()
    rdv = rdv_service.take_rdv(patient=patient, doctor=doctor, start=data.start)
    return ReservationOutput.serialize(rdv)


@router.delete("/{reservation_id}", status_code=204,
               dependencies=[Depends(AuthRoute(Patient))],
               description="Cancel a reservation to the patient's doctor. A reservation can't be"
                           "cancelled 48 hours before. This endpoint is available for an "
                           "<code>authenticated:patient</code>",
               responses={
                   403: {"description": "If not a patient"},
                   400: {"description": "If it's too late to cancel the reservation"},
                   404: {"description": "If the reservation doesn't exist"},
               }
               )
def cancel_reservation(reservation_id: int, data: CancelReservationInput):
    rdv = uow.event.rendez_vous.get_by_pk(reservation_id)
    rdv_service.cancel_rdv(rdv, reason=data.reason)


@router.get("/schedules/{doctor_id}", dependencies=[Depends(AuthRoute(Patient))], response_model=List[datetime],
            description="Get list of schedule of the patient's doctor to be able to make "
                        "reservation afterwards. This endpoint is available for an "
                        "<code>authenticated:patient</code>",
            responses={
                403: {"description": "If not a patient or not a doctor of the patient"},
            })
def get_schedules(doctor_id: int,patient: Patient = Depends(get_user)):
    doctor = uow.user.doctor.get_by_pk(doctor_id)
    if not patient.own_doctor(doctor):
        raise DontOwnDoctor()
    return doctor_service.get_schedules(patient=patient, doctor=doctor)
