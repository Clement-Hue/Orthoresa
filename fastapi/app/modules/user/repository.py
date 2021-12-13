from abc import abstractmethod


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
        Verify if the current email is not already present in
        database, if so raise an error otherwise return None
        :param email: the email to verify
        :raises AlreadyExistEmail: if the email is already used by another user
        """
        pass


    def add(self, user: User):
        """
        Verify the uniqueness of the email and add the user to the database
        :param user: the user
        """
        self.verify_email_uniqueness(user.email)
        super().add(user)


class SQLAUserRepository(UserRepository, SQLABaseRepository):
    def verify_email_uniqueness(self, email: str):
        exist = self.session.query(User).filter_by(email=email).first()
        if exist:
            raise AlreadyExistEmail()

    def get_user_by_email(self, email: str):
        return self.session.query(User).filter_by(email=email).first()

    def get_user(self, id: int):
        return self.session.query(User).filter_by(id=id).first()


