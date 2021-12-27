from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.setting.schemas import SettingsOutput
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor

router = APIRouter()

@router.get("/",response_model=SettingsOutput  ,
            description="Get setting of the current doctor. This "
                        "endpoint is only available for <code>authenticated:doctor</code>",
            dependencies=[Depends(AuthRoute(Doctor))],
            responses={
                403: {"description": "Forbidden if not a doctor"},
            })
@inject
def get_settings(doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"])):
    setting = uow.doctor.get_setting(doctor)
    return SettingsOutput.serialize_setting(setting)