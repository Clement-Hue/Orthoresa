from pydantic import Field, root_validator
from pydantic.schema import time

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.user.doctor.models import Setting


class BaseDaysSettings(CamelCaseModel):
    activate: bool = Field(..., description="True if it's a working day")
    start: time = Field(..., description="Hour of the beginning of the day")
    end: time = Field(..., description="Hour of the end of the day")
    start_break: time = Field(..., description="Hour of the beginning of the lunch break")
    end_break: time = Field(..., description="Hour of the end of the lunch break")


class DaysSettingInput(BaseDaysSettings):
    @root_validator(skip_on_failure=True)
    def check_time(cls, values):
        if not values["start"] < values["start_break"] < values["end_break"] < values["end"]:
            raise ValueError('La fin ne peut être avant le début')
        return values


class DaysSettingOutput(BaseDaysSettings):
    id: int


class DaysListInput(CamelCaseModel):
    mon: DaysSettingInput
    tue: DaysSettingInput
    wed: DaysSettingInput
    thu: DaysSettingInput
    fri: DaysSettingInput
    sat: DaysSettingInput


class DaysListOutput(CamelCaseModel):
    mon: DaysSettingOutput
    tue: DaysSettingOutput
    wed: DaysSettingOutput
    thu: DaysSettingOutput
    fri: DaysSettingOutput
    sat: DaysSettingOutput


class BaseSetting(CamelCaseModel):
    nb_open_week: int = Field(..., gt=0, lt=13, description="Number of week to open the agenda for rendez-vous")


class SettingOutput(BaseSetting):
    days: DaysListOutput = Field(..., description="List of day's setting")

    @classmethod
    def serialize_setting(cls, setting: Setting):
        return cls.parse_obj({
            "nb_open_week": setting.nb_open_week,
            "days": {
                "mon": setting.days.monday.__dict__,
                "tue": setting.days.tuesday.__dict__,
                "wed": setting.days.wednesday.__dict__,
                "thu": setting.days.thursday.__dict__,
                "fri": setting.days.friday.__dict__,
                "sat": setting.days.saturday.__dict__
            }
        })


class SettingInput(BaseSetting):
    days: DaysListInput = Field(..., description="List of day's setting")
