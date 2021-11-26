from app.core.exceptions import AlreadyExistEmail
from app.modules.user.models import User
from app.modules.repository import SQLABaseRepository


class SQLAUserRepository(SQLABaseRepository):
    def save(self, user: User):
        if self.session.query(User).filter_by(email=user.email).first():
            raise AlreadyExistEmail()
        super().save(user)


