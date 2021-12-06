from abc import abstractmethod

from app.core.exceptions import AlreadyExistEmail
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository, BaseRepository


class UserRepository(BaseRepository):
    @abstractmethod
    def get_user(self, email: str) -> User:
        pass


class SQLAUserRepository(UserRepository, SQLABaseRepository):
    def check_constraints(self, user: User):
        if self.session.query(User).filter_by(email=user.email).first():
            raise AlreadyExistEmail()

    def get_user(self, email: str):
        return self.session.query(User).filter_by(email=email).first()