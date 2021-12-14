from abc import abstractmethod


from app.core.events import ChangeEmail
from app.core.exceptions import AlreadyExistEmail
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository, BaseRepository


class UserRepository(BaseRepository):

    @abstractmethod
    def get_user_by_email(self, email: str) -> User:
        pass

    @abstractmethod
    def get_user(self, id: int) -> User:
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

    def verify_email_uniqueness(self, email: str):
        if self.session.query(User).filter_by(_email=email).first():
            raise AlreadyExistEmail()


    def get_user_by_email(self, email: str):
        return self.session.query(User).filter_by(_email=email).first()

    def get_user(self, id: int):
        return self.session.query(User).filter_by(id=id).first()
