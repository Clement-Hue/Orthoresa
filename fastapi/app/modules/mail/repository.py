from app.modules.mail.models import Mail
from app.modules.repository import BaseRepository


class MailRepository(BaseRepository):
    entity = Mail
