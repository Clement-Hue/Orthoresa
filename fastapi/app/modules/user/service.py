from __future__ import annotations
from app.core.commands import CommandHandler, command_handler
from app.core.exceptions import UnAuthorized
from app.core.tokens import RefreshToken
from app.core.utils import pwd_context
from app.modules.user import User
from app.modules.user.commands import DeleteAccount, Login, ChangeUserInfo


@command_handler(DeleteAccount)
class DeleteAccountHandler(CommandHandler):
    def execute(self, command):
        self.uow.user.delete(command.user)


@command_handler(Login)
class LoginHandler(CommandHandler):
    def execute(self, command: Login):
        email, password = command.email, command.password
        user = self.uow.user.get_user_by_email(email=email)
        if not user:
            raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
        if not user.verify_password(password):
            raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
        self.update_user_password(user=user, plain_password=password)
        refresh = RefreshToken.create(user)
        return {"refresh": str(refresh), 'access': str(refresh.access_token)}

    def update_user_password(self, user:User, plain_password: str):
        valid, new_hash = pwd_context.verify_and_update(plain_password, user.password)
        if valid and new_hash:
            user.password = new_hash


@command_handler(ChangeUserInfo)
class ChangeUserInfoHandler(CommandHandler):
    def execute(self, command: ChangeUserInfo):
        user = command.user
        user.firstname = command.firstname
        user.lastname = command.lastname
        user.email = command.email
        user.phone_number = command.phone_number
        return user
