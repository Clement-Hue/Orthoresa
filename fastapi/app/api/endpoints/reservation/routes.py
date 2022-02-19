from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, Query

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.reservation.schemas import ReservationOutput, ReservationInput
from app.core.unit_of_work import uow
from app.modules.user.patient.models import Patient
from app.modules.events.rendez_vous import service

router = APIRouter()

@router.get("/", response_model=List[ReservationOutput],
            dependencies=[Depends(AuthRoute(Patient))],
            description="Get all reservations of a patient. This endpoint is available for an "
                        "<code>authenticated:patient</code>"
            )
def get_all_reservations(start: datetime = Query(None, description="Return absences ending after this date"),
                        end: datetime = Query(None, description="Return absences starting before this date"),
                        patient: Patient = Depends(get_user)):
    list_rdv = uow.rendez_vous.get_all_of_patient(patient=patient, start=start, end=end)
    return [ReservationOutput.serialize(rdv) for rdv in list_rdv]

@router.post("/", response_model=ReservationOutput, status_code=201,
            dependencies=[Depends(AuthRoute(Patient))],
            description="Take a reservation to the patient's doctor. This endpoint is available for an "
                        "<code>authenticated:patient</code>"
            )
def take_reservation(input: ReservationInput, patient: Patient = Depends(get_user)):
    rdv = service.take_rdv(patient=patient, start=input.start)
    return ReservationOutput.serialize(rdv)