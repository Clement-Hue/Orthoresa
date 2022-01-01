from typing import List

from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter, Depends, Query
from datetime import datetime

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.absence.schemas import AbsenceOutput, AbsenceInput
from app.api.endpoints.events.schmeas import RenewEventInput
from app.core.commands import CommandBus
from app.core.exceptions import Forbidden
from app.core.unit_of_work import UnitOfWork
from app.modules.events.absence.commands import CreateAbsence, ChangeAbsence, DeleteAbsence, RenewAbsence
from app.modules.user import Doctor, User

router = APIRouter()


@router.get("/", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=List[AbsenceOutput],
            description="Get all absences of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                403: {"description": "Forbidden if not a doctor"}
            })
@inject
def get_all_absences(start: datetime = Query(None, description="Return absences ending after this date"),
                 end: datetime = Query(None, description="Return absences starting before this date"),
                 uow: UnitOfWork = Depends(Provide["uow"]),
                 doctor: Doctor = Depends(get_user)):
    absences = uow.absence.get_absences(doctor=doctor, start=start, end=end)
    return [AbsenceOutput.serialize_absence(abs) for abs in absences]


@router.post("/", status_code=201, dependencies=[Depends(AuthRoute(Doctor))],
             response_model=AbsenceOutput,
             description="Create an absence for the current doctor. This endpoint is only "
                         "available for <code>authenticated:doctor</code>",
             responses={
                 400: {"description": "The absence overlap another event"},
                 403: {"description": "Forbidden if not a doctor"}
             })
@inject
def create_absence(input: AbsenceInput, bus: CommandBus = Depends(Provide["command_bus"]),
                   doctor: Doctor = Depends(get_user)):
    abs = bus.dispatch(CreateAbsence(doctor=doctor, **input.dict()))
    return AbsenceOutput.serialize_absence(abs)


@router.get("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=AbsenceOutput,
            description="Get details about an absence of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                403: {"description": "Forbidden if not a doctor or not owner"},
                404: {"description": "The absence doesn't exist"}
            })
@inject
def get_absence(absence_id: int, user: User = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"])):
    abs = uow.absence.get_absence(absence_id)
    if not user.own_absence(abs):
        raise Forbidden()
    return AbsenceOutput.serialize_absence(abs)


@router.put("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))],
            response_model=AbsenceOutput,
            description="Update an absence of the current doctor. This endpoint is only "
                        "available for <code>authenticated:doctor</code>",
            responses={
                400: {"description": "The absence overlap another event"},
                403: {"description": "Forbidden if not a doctor or not owner"},
                404: {"description": "The absence doesn't exist"}
            })
@inject
def update_absence(absence_id: int, input: AbsenceInput, bus: CommandBus = Depends(Provide["command_bus"]),
                   user: User = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"])):
    abs = uow.absence.get_absence(absence_id)
    if not user.own_absence(abs):
        raise Forbidden()
    bus.dispatch(ChangeAbsence(absence=abs, **input.dict()))
    return AbsenceOutput.serialize_absence(abs)


@router.delete("/{absence_id}", dependencies=[Depends(AuthRoute(Doctor))], status_code=204,
               description="Delete an absence of the current doctor. This endpoint is only "
                           "available for <code>authenticated:doctor</code>",
               responses={
                   403: {"description": "Forbidden if not a doctor or not owner"},
                   404: {"description": "The absence doesn't exist"}
               })
@inject
def delete_absence(absence_id: int, bus: CommandBus = Depends(Provide["command_bus"]),
                   user: User = Depends(get_user), uow: UnitOfWork = Depends(Provide['uow'])):
    abs = uow.absence.get_absence(absence_id)
    if not user.own_absence(abs):
        raise Forbidden()
    bus.dispatch(DeleteAbsence(abs))


@router.post("/{absence_id}/renew", dependencies=[Depends(AuthRoute(Doctor))], status_code=201,
             response_model=List[AbsenceOutput], response_description="Return the renewed absences",
             description="Renew an absence for the next weeks of the current doctor. This endpoint is only "
                         "available for <code>authenticated:doctor</code>",
             responses={
                 403: {"description": "Forbidden if not a doctor or not owner"},
                 400: {"description": "If a renewed absence overlap another event"},
                 404: {"description": "The absence doesn't exist"}
             })
@inject
def renew_absence(absence_id: int, input: RenewEventInput, bus: CommandBus = Depends(Provide["command_bus"]),
                  user: User = Depends(get_user), uow: UnitOfWork = Depends(Provide['uow'])):
    abs = uow.absence.get_absence(absence_id)
    if not user.own_absence(abs):
        raise Forbidden()
    absences = bus.dispatch(RenewAbsence(absence=abs, **input.dict()))
    return [AbsenceOutput.serialize_absence(absence) for absence in absences]
