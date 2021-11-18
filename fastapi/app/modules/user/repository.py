from abc import ABC

from sqlalchemy.orm import Session

from app.core.exceptions import AlreadyExistEmail
from app.core.repositories import SQLABaseRepository
from app.modules import User


class SQLAUserRepository(SQLABaseRepository):
    def save(self, user: User):
        if self.session.query(User).filter_by(email=user.email).first():
            raise AlreadyExistEmail()
        self.session.add(user)
        self.session.commit()
