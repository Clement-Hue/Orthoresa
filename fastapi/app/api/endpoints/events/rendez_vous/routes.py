from dependency_injector.wiring import inject, Provide
from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.events.rendez_vous.schemas import RendezVousOutput
from app.core.exceptions import Forbidden
from app.core.unit_of_work import UnitOfWork
from app.modules.user import User

router = APIRouter()


@router.get("/{rdv_id}", response_model=RendezVousOutput, dependencies=[Depends(AuthRoute())],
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
    return RendezVousOutput.serialize_rdv(rdv)