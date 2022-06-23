from sqlalchemy.orm import Session

from app.modules.mail.models import Mail
from app.modules.user.models import User


def test_mapping_mail(sqla_session: Session, insert_mail):
    mail: Mail = sqla_session.query(Mail).first()
    assert mail.subject == "Nouveau rendez-vous"
    assert mail.message == "message"
    assert mail.sender_id == 1
    assert mail.receiver_id == 2
    assert isinstance(mail.sender, User) is True
    assert isinstance(mail.receiver, User) is True
