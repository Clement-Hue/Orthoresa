from abc import abstractmethod

from app.core.exceptions import AlreadyExistEmail, NotFound
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository, BaseRepository


class UserRepository(BaseRepository):

    @abstractmethod
    def get_user_by_email(self, email: str) -> User:
        pass

    @abstractmethod
    def get_user(self, id: int) -> User:
        """
        Get the user data from the database
        :param id: id of the user
        :return: User
        :raises NotFound: if the user doesn't exist
        """
        pass

    @abstractmethod
    def verify_email_uniqueness(self, email: str):
        """
        Verify if the email pass as parameter is already used by another user
        :param email: the email to verify
        :raises AlreadyExistEmail: if the email is already used by another user
        """
        pass



class SQLAUserRepository(UserRepository, SQLABaseRepository):

    def verify_email_uniqueness(self, email: str) -> None:
        if self.session.query(User).filter_by(_email=email).first():
            raise AlreadyExistEmail()

    def get_user_by_email(self, email: str) -> User:
        return self.session.query(User).filter_by(_email=email).first()

    def get_user(self, id: int) -> User:
        user =  self.session.query(User).filter_by(id=id).first()
        if not user:
            raise NotFound(message="Cet utilisateur n'existe pas", type="not_found.user")
        return user
