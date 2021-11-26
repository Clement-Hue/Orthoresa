from app.core.interfaces import BaseService
from app.core.utils import pwd_context
from app.modules.user import User


class UserService(BaseService):
    def update_user_password(self, user:User, plain_password: str):
        valid, new_hash = pwd_context.verify_and_update(plain_password, user.password)
        if valid and new_hash:
            user.set_password(new_hash)
        self.uow.user.save(user)