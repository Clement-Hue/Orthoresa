from pydantic.schema import timedelta

from app.api.endpoints.user.schemas import UserOutput


class PatientOutput(UserOutput):
    rdv_duration: timedelta
    pseudo: str
