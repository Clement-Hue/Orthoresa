from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, Query

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.absence.schemas import AbsenceOutput, AbsenceInput
from app.api.endpoints.events.schmeas import RenewEventInput
from app.core.exceptions import Forbidden, DontOwnAbsence
from app.core.unit_of_work import uow
from app.modules.events.absence import service
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User

router = APIRouter()


@router.get("/", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=List[AbsenceOutput],
            description="Get all absences of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                403: {"description": "Forbidden if not a doctor"}
            })
def get_all_absences(start: datetime = Query(None, description="Return absences ending after this date"),
                     end: datetime = Query(None, description="Return absences starting before this date"),
                     doctor: Doctor = Depends(get_user)):
    absences = uow.event.absence.get_all(doctor=doctor, start=start, end=end)
    return [AbsenceOutput.serialize(abs) for abs in absences]


@router.post("/", status_code=201, dependencies=[Depends(AuthRoute(Doctor))],
             response_model=AbsenceOutput,
             description="Create an absence for the current doctor. This endpoint is only "
                         "available for <code>authenticated:doctor</code>",
             responses={
                 400: {"description": "The absence overlap another event"},
                 403: {"description": "Forbidden if not a doctor"}
             })
def create_absence(data: AbsenceInput, doctor: Doctor = Depends(get_user)):
    absence = service.create_absence(doctor=doctor, **data.dict())
    return AbsenceOutput.serialize(absence)


@router.get("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=AbsenceOutput,
            description="Get details about an absence of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                403: {"description": "Forbidden if not a doctor or not owner"},
                404: {"description": "The absence doesn't exist"}
            })
def get_absence(absence_id: int, user: User = Depends(get_user)):
    absence = uow.event.absence.get_by_pk(absence_id)
    if not user.own_absence(absence):
        raise DontOwnAbsence()
    return AbsenceOutput.serialize(absence)


@router.put("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=AbsenceOutput,
            description="Update an absence of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                400: {"description": "The absence overlap another event"},
                403: {"description": "Forbidden if not a doctor or not owner"},
                404: {"description": "The absence doesn't exist"}
            })
def update_absence(absence_id: int, data: AbsenceInput, user: User = Depends(get_user)):
    absence = uow.event.absence.get_by_pk(absence_id)
    if not user.own_absence(absence):
        raise DontOwnAbsence()
    service.change_absence(absence=absence, **data.dict())
    return AbsenceOutput.serialize(absence)


@router.delete("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))], status_code=204,
               description="Delete an absence of the current doctor. This endpoint is only "
                           "available for <code>authenticated:doctor</code>",
               responses={
                   403: {"description": "Forbidden if not a doctor or not owner"},
                   404: {"description": "The absence doesn't exist"}
               })
def delete_absence(absence_id: int, user: User = Depends(get_user)):
    absence = uow.event.absence.get_by_pk(absence_id)
    if not user.own_absence(absence):
        raise DontOwnAbsence()
    service.delete_absence(absence=absence)


@router.post("/{absence_id}/renew", dependencies=[Depends(AuthRoute(Doctor))], status_code=201,
             response_model=List[AbsenceOutput], response_description="Return the renewed absences",
             description="Renew an absence for the next weeks of the current doctor. This endpoint is only "
                         "available for <code>authenticated:doctor</code>",
             responses={
                 403: {"description": "Forbidden if not a doctor or not owner"},
                 400: {"description": "If a renewed absence overlap another event"},
                 404: {"description": "The absence doesn't exist"}
             })
def renew_absence(absence_id: int, data: RenewEventInput, user: User = Depends(get_user)):
    absence = uow.event.absence.get_by_pk(absence_id)
    if not user.own_absence(absence):
        raise DontOwnAbsence()
    absences = service.renew_absence(absence=absence, **data.dict())
    return [AbsenceOutput.serialize(absence) for absence in absences]
