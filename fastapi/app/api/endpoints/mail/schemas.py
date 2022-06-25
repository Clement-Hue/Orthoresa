from pydantic import Field

from app.api.endpoints.schemas import CamelCaseModel
from app.modules.mail.models import Mail


class MailOutput(CamelCaseModel):
    id: int = Field(..., description="Id of the mail")
    subject: str = Field(...,description="Subject of the mail")
    message: str = Field(..., description="THe body of the mail in html format")

    @classmethod
    def serialize(cls, mail: Mail):
        return cls.parse_obj({
           "id": mail.id,
           "subject": mail.subject,
           "message": mail.message
        })

