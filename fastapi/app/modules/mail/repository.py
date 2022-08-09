from app.core.decorators import repository
from app.modules.mail.models import Mail
from app.modules.repository import BaseRepository


@repository("mail")
class MailRepository(BaseRepository):
    entity = Mail
