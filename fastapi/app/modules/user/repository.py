from app.core.decorators import repository
from app.core.exceptions import NotFoundUser
from app.modules.repository import BaseRepository
from app.modules.user.models import User
from fast_alchemy.persistence.database import db

@repository("user")
class UserRepository(BaseRepository):
    entity = User
    not_found_exception = NotFoundUser

    def get_by_email(self, email: str) -> User:
        return db.session.query(User).filter_by(email=email).first()
