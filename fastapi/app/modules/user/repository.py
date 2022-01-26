from app.core.exceptions import NotFoundUser
from app.modules.user.models import User
from app.modules.repository import BaseRepository
from app.persistences.sqla import db


class UserRepository(BaseRepository):
    entity = User
    not_found_exception = NotFoundUser

    def get_by_email(self, email: str) -> User:
        return db.session.query(User).filter_by(email=email).first()
