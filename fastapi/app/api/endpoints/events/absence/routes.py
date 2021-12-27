from typing import List

from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter, Depends, Query
from datetime import datetime

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.absence.schemas import AbsenceOutput
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor

router = APIRouter()

@router.get("/", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=List[AbsenceOutput],
            description="Get all absences of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>")
@inject
def get_absences(start: datetime = Query(None, description="Return absences ending after this date"),
                 end: datetime = Query(None, description="Return absences starting before this date"),
                 uow: UnitOfWork = Depends(Provide["uow"]),
                 doctor: Doctor = Depends(get_user)):
    absences = uow.absence.get_absence(doctor=doctor, start=start, end=end)
    return [AbsenceOutput.serialize_absence(abs) for abs in absences]
