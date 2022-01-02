from abc import abstractmethod

from app.core.exceptions import NotFoundUser
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository, BaseRepository


class UserRepository(BaseRepository):

    @abstractmethod
    def get_user_by_email(self, email: str) -> User:
        pass

    @abstractmethod
    def get_user(self, id: int):
        """
        Get the user data from the database
        :param id: id of the user
        :return: User
        :raises NotFound: if the user doesn't exist
        """
        pass



class SQLAUserRepository(UserRepository, SQLABaseRepository):

    def get_user_by_email(self, email: str) -> User:
        return self.session.query(User).filter_by(email=email).first()

    def get_user(self, id: int) -> User:
        user =  self.session.query(User).get(id)
        if not user:
            raise NotFoundUser()
        return user
