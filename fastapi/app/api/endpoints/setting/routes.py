from fastapi import APIRouter, Depends

from app.api.deps import AuthRoute, get_user
from app.api.endpoints.setting.schemas import SettingOutput, SettingInput
from app.core.unit_of_work import uow
from app.modules.user.doctor import service
from app.modules.user.doctor.models import Doctor

router = APIRouter()


@router.get("/", response_model=SettingOutput,
            description="Get setting of the current doctor. This "
                        "endpoint is only available for <code>authenticated:doctor</code>",
            dependencies=[Depends(AuthRoute(Doctor))],
            responses={
                403: {"description": "Forbidden if not a doctor"},
            })
def get_settings(doctor: Doctor = Depends(get_user)):
    setting = uow.doctor.get_setting(doctor)
    return SettingOutput.serialize_setting(setting)


@router.put("/", response_model=SettingOutput,
            description="Change setting of the current doctor. This "
                        "endpoint is only available for <code>authenticated:doctor</code>",
            dependencies=[Depends(AuthRoute(Doctor))],
            responses={
                403: {"description": "Forbidden if not a doctor"},
            })
def change_setting(input: SettingInput, doctor: Doctor = Depends(get_user)):
    service.change_doctor_setting(doctor=doctor, nb_open_week=input.nb_open_week, mon=input.days.mon,
                                  tue=input.days.tue, wed=input.days.wed, fri=input.days.fri, thu=input.days.thu,
                                  sat=input.days.sat)
    return SettingOutput.serialize_setting(doctor.setting)
