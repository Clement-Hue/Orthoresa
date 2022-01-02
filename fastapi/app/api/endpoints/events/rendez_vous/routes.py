from dependency_injector.wiring import inject, Provide
from typing import List, Union
from fastapi import APIRouter, Depends, Query
from datetime import datetime

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.rendez_vous.schemas import RendezVousDoctorOutput, RendezVousPatientOutput
from app.core.exceptions import Forbidden
from app.core.unit_of_work import UnitOfWork
from app.modules.user import User

router = APIRouter()


@router.get("/", response_model=List[Union[RendezVousDoctorOutput, RendezVousPatientOutput]], dependencies=[Depends(AuthRoute())],
            description="Get all rendez-vous of a user. This endpoint is available for an "
                        "<code>authenticated:doctor</code> and an <code>authenticated:patient</code>",
            )
@inject
def get_all_rendez_vous(start: datetime = Query(None, description="Return absences ending after this date"),
                        end: datetime = Query(None, description="Return absences starting before this date"),
                        uow: UnitOfWork = Depends(Provide["uow"]),
                        user: User = Depends(get_user)):
    list_rdv = uow.rendez_vous.get_rendez_vous_of_doctor(user, start=start, end=end)
    return [RendezVousDoctorOutput.serialize_rdv(rdv) for rdv in list_rdv]


@router.get("/{rdv_id}", response_model=Union[RendezVousDoctorOutput, RendezVousPatientOutput], dependencies=[Depends(AuthRoute())],
            description="Get details about a rendez-vous",
            responses={
                403: {"description": "If not owner of the rendez-vous"},
                404: {"description": "If the rendez-vous is not found"},
            })
@inject
def get_rendez_vous(rdv_id: int, uow: UnitOfWork = Depends(Provide["uow"]),
                    user: User = Depends(get_user)):
    rdv = uow.rendez_vous.get_rendez_vous(rdv_id)
    if not user.own_rendez_vous(rdv):
        raise Forbidden()
    return RendezVousDoctorOutput.serialize_rdv(rdv)
