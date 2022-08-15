from typing import TypeVar

from app.modules.repository import EntityRepository
from app.modules.user.models import User

T = TypeVar("T", bound=User)

class BaseUserRepository(EntityRepository[T]):

    def get_by_email(self, email: str) -> T:
        return self.db.session.query(User).filter_by(email=email).first()
