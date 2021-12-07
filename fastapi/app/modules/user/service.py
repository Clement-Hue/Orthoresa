from app.core.exceptions import UnAuthorized
from app.core.tokens import RefreshToken
from app.modules.service import BaseService
from app.core.utils import pwd_context
from app.modules.user import User


class UserService(BaseService):
    def update_user_password(self, user:User, plain_password: str):
        valid, new_hash = pwd_context.verify_and_update(plain_password, user.password)
        if valid and new_hash:
            user.set_password(new_hash)

    def login(self, email: str, password: str):
        user = self.uow.user.get_user_by_email(email=email)
        if not user:
            raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
        if not user.verify_password(password):
            raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
        self.update_user_password(user=user, plain_password=password)
        refresh = RefreshToken.create(user)
        return {"refresh": str(refresh), 'access': str(refresh.access_token)}
