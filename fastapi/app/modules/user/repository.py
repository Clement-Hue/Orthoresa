from app.core.exceptions import NotFoundUser
from app.modules.repository import EntityRepository
from app.modules.user.models import User

class UserRepository(EntityRepository[User]):
    entity = User
    not_found_exception = NotFoundUser

    def get_by_email(self, email: str) -> User:
        return self.db.session.query(User).filter_by(email=email).first()
