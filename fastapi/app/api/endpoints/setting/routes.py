from dependency_injector.wiring import Provide, inject
from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.setting.schemas import SettingOutput, SettingInput
from app.core.commands import CommandBus
from app.core.unit_of_work import UnitOfWork
from app.modules.user import Doctor, ChangeSetting

router = APIRouter()

@router.get("/",response_model=SettingOutput  ,
            description="Get setting of the current doctor. This "
                        "endpoint is only available for <code>authenticated:doctor</code>",
            dependencies=[Depends(AuthRoute(Doctor))],
            responses={
                403: {"description": "Forbidden if not a doctor"},
            })
@inject
async def get_settings(doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"])):
    setting = await uow.doctor.get_setting(doctor)
    return SettingOutput.serialize_setting(setting)

@router.put("/",response_model=SettingOutput  ,
            description="Change setting of the current doctor. This "
                        "endpoint is only available for <code>authenticated:doctor</code>",
            dependencies=[Depends(AuthRoute(Doctor))],
            responses={
                400: {"description": "If the beginnings of days are before the end"},
                403: {"description": "Forbidden if not a doctor"},
            })
@inject
async def change_setting(input:SettingInput, doctor: Doctor = Depends(get_user), uow: UnitOfWork = Depends(Provide["uow"]),
                   bus: CommandBus = Depends(Provide["command_bus"])):
    setting = await uow.doctor.get_setting(doctor)
    await bus.dispatch(ChangeSetting(setting=setting, **input.dict()))
    return SettingOutput.serialize_setting(setting)