from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.setting.schemas import SettingsOutput
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor, Setting

router = APIRouter()

@router.get("/",response_model=SettingsOutput  ,description="Get setting of the current doctor",
            dependencies=[Depends(AuthRoute(Doctor))])
@inject
def get_settings(doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"])):
    setting = uow.doctor.get_setting(doctor)
    return SettingsOutput.serialize_setting(setting)