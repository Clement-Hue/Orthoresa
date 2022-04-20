from datetime import datetime
from typing import List

from fastapi import APIRouter, Depends, Query

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.rendez_vous.schemas import RendezVousOutput, \
    RendezVousInput, RendezVousUpdateInput, RendezVousDeleteInput
from app.api.endpoints.events.schmeas import RenewEventInput
from app.core.exceptions import Forbidden
from app.core.unit_of_work import uow
from app.modules.events.rendez_vous import service
from app.modules.user.doctor.models import Doctor
from app.modules.user.models import User

router = APIRouter()


@router.get("/", response_model=List[RendezVousOutput],
            dependencies=[Depends(AuthRoute(Doctor))],
            description="Get all rendez-vous of a doctor. This endpoint is available for an "
                        "<code>authenticated:doctor</code>"
            )
def get_all_rendez_vous(start: datetime = Query(None, description="Return rendez-vous ending after this date"),
                        end: datetime = Query(None, description="Return rendez-vous starting before this date"),
                        patient: int = Query(None, description="Return rendez-vous of the patient"),
                        user: User = Depends(get_user)):
    list_rdv = uow.event.rendez_vous.get_all(doctor=user, start=start, end=end, patient_id=patient)
    return [RendezVousOutput.serialize(rdv) for rdv in list_rdv]


@router.get("/{rdv_id}", response_model=RendezVousOutput ,
            dependencies=[Depends(AuthRoute(Doctor))],
            description="Get details about a rendez-vous. This endpoint is available for an"
                        " <code>authenticated:doctor</code>",
            responses={
                403: {"description": "If not owner of the rendez-vous"},
                404: {"description": "If the rendez-vous is not found"},
            })
def get_rendez_vous(rdv_id: int, user: User = Depends(get_user)):
    rdv = uow.event.rendez_vous.get_by_pk(rdv_id)
    if not user.own_rendez_vous(rdv):
        raise Forbidden()
    return RendezVousOutput.serialize(rdv)


@router.post("/", response_model=RendezVousOutput, dependencies=[Depends(AuthRoute(Doctor))], status_code=201,
             description="Create a rendez-vous. This endpoint is available for an <code>authenticated:doctor</code>.",
             responses={
                 400: {"description": "if the rendez-vous overlap another event"},
                 404: {"description": "if the patient doesn't exist"},
                 403: {"description": "if not a doctor or the patient is not followed by the doctor"},
             })
def create_rendez_vous(input: RendezVousInput, doctor: Doctor = Depends(get_user)):
    input = input.dict()
    patient = uow.patient.get_by_pk(input.pop("patient"))
    if not doctor.own_patient(patient):
        raise Forbidden(type="not_owner.patient")
    rdv = service.create_rdv(**input, patient=patient)
    return RendezVousOutput.serialize(rdv)


@router.put("/{rdv_id}", response_model=RendezVousOutput, dependencies=[Depends(AuthRoute(Doctor))],
            description="Update a rendez-vous. This endpoint is available for an <code>authenticated:doctor</code>.",
            responses={
                400: {"description": "if the rendez-vous overlap another event"},
                404: {"description": "if the rendez-vous doesn't exist"},
                403: {"description": "if not a doctor or the rendez-vous doesn't belong to the doctor"},
            })
def update_rendez_vous(rdv_id: int, input: RendezVousUpdateInput, doctor: Doctor = Depends(get_user)):
    rdv = uow.event.rendez_vous.get_by_pk(rdv_id)
    if not doctor.own_rendez_vous(rdv):
        raise Forbidden()
    service.update_rdv(**input.dict(), rdv=rdv)
    return RendezVousOutput.serialize(rdv)


@router.delete("/{rdv_id}", dependencies=[Depends(AuthRoute(Doctor))], status_code=204,
            description="Delete a rendez-vous. This endpoint is available for an <code>authenticated:doctor</code>.",
            responses={
                404: {"description": "if the rendez-vous doesn't exist"},
                403: {"description": "if not a doctor or the rendez-vous doesn't belong to the doctor"},
            })
def delete_rendez_vous(rdv_id: int, input: RendezVousDeleteInput, doctor: Doctor = Depends(get_user) ):
    rdv = uow.event.rendez_vous.get_by_pk(rdv_id)
    if not doctor.own_rendez_vous(rdv):
        raise Forbidden()
    service.delete_rdv(rdv, reason=input.reason)

@router.post("/{rdv_id}/renew", dependencies=[Depends(AuthRoute(Doctor))], status_code=201,
             response_model=List[RendezVousOutput], response_description="Return the renewed rendez-vous",
             description="Renew an rendez-vous for the next weeks of the current doctor. This endpoint is only "
                         "available for <code>authenticated:doctor</code>",
             responses={
                 403: {"description": "Forbidden if not a doctor or not owner"},
                 400: {"description": "If a renewed rendez-vous overlap another event"},
                 404: {"description": "The rendez-vous doesn't exist"}
             })
def renew_rendez_vous(rdv_id: int, input: RenewEventInput, user: User = Depends(get_user)):
    rdv = uow.event.rendez_vous.get_by_pk(rdv_id)
    if not user.own_rendez_vous(rdv):
        raise Forbidden()
    rdvs = service.renew_rdv(rdv=rdv, **input.dict())
    return [RendezVousOutput.serialize(rdv) for rdv in rdvs]
