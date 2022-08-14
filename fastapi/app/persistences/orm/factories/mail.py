from factory import SubFactory
from factory.alchemy import SQLAlchemyModelFactory

from app.modules.mail.models import Mail
from app.persistences.orm.factories import DoctorFactory, PatientFactory


class MailFactory(SQLAlchemyModelFactory):
    class Meta:
        model = Mail

    sender = SubFactory(DoctorFactory)
    receiver = SubFactory(PatientFactory)
    subject = "subject of the mail"
    message = "message of the mail"
