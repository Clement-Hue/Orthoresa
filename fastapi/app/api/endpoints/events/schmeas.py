from pydantic import Field

from app.api.endpoints.schemas import CamelCaseModel


class RenewEventInput(CamelCaseModel):
    times: int = Field(...,description="Number of weeks to renew the event")