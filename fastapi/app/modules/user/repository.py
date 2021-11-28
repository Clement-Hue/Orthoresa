from abc import abstractmethod
from typing import TypedDict

from app.core.exceptions import AlreadyExistEmail
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository, BaseRepository


class UserValues(TypedDict):
    firstname: str
    lastname: str
    phone_number: str
    email: str


class UserRepository(BaseRepository):
    @abstractmethod
    def update(self, user, values: UserValues):
        pass


class SQLAUserRepository(UserRepository, SQLABaseRepository):
    def check_constraints(self, user: User):
        if self.session.query(User).filter_by(email=user.email).first():
            raise AlreadyExistEmail()

    def update(self, user, values: UserValues):
        pass
