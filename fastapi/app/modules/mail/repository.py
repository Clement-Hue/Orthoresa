from app.modules.mail.models import Mail
from app.modules.repository import EntityRepository


class MailRepository(EntityRepository[Mail]):
    entity = Mail
