from pydantic import Field
from pydantic.schema import time

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.user import Setting


class DaysSettingOutput(CamelCaseModel):
    id: int
    activate: bool = Field(..., description="True if it's a working day")
    start: time = Field(..., description="Hour of the beginning of the day")
    end: time = Field(..., description="Hour of the end of the day")
    start_break: time = Field(..., description="Hour of the beginning of the lunch break")
    end_break: time = Field(..., description="Hour of the end of the lunch break")

class DayList(CamelCaseModel):
    mon: DaysSettingOutput
    tue: DaysSettingOutput
    wed: DaysSettingOutput
    thu: DaysSettingOutput
    fri: DaysSettingOutput
    sat: DaysSettingOutput

class SettingsOutput(CamelCaseModel):
    nb_open_week: int = Field(..., description="Number of week to open the agenda for rendez-vous")
    days: DayList = Field(..., description="List of day's setting")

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
