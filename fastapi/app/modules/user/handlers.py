from __future__ import annotations

from asgiref.sync import async_to_sync
from dependency_injector.wiring import inject, Provide

from app.core.commands import CommandBus, CommandHandler
from app.core.events import EventBus
from app.modules.user import ChangePassword
from app.modules.user.events import EmailChanged
from app.core.exceptions import UnAuthorized, InvalidCurrentPassword
from app.core.tokens import RefreshToken
from app.core.unit_of_work import UnitOfWork
from app.modules.user.commands import DeleteAccount, Login, ChangeUserInfo
from app.modules.user.utils import update_user_password


@EventBus.handler(event=EmailChanged)
@inject
def verify_email_uniqueness(event: EmailChanged, uow: UnitOfWork = Provide["uow"]):
    async_to_sync( uow.user.verify_email_uniqueness)(event.value)


@CommandBus.handler(DeleteAccount)
class DeleteAccountHandler(CommandHandler):
    async def execute(self, command):
        await self.uow.user.delete(command.user)


@CommandBus.handler(Login)
class LoginHandler(CommandHandler):
    async def execute(self, command: Login):
        email, password = command.email, command.password
        user = await self.uow.user.get_user_by_email(email=email)
        if not user:
            raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
        if not user.verify_password(password):
            raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
        update_user_password(user=user, plain_password=password)
        refresh = RefreshToken.create(user)
        return {"refresh": str(refresh), 'access': str(refresh.access_token)}


@CommandBus.handler(ChangeUserInfo)
class ChangeUserInfoHandler(CommandHandler):
    async def execute(self, command: ChangeUserInfo):
        user = command.user
        user.firstname = command.firstname
        user.lastname = command.lastname
        user.email = command.email
        user.phone_number = command.phone_number


@CommandBus.handler(ChangePassword)
class ChangePasswordHandler(CommandHandler):
    async def execute(self, cmd: ChangePassword):
        if not cmd.user.verify_password(cmd.old_password):
            raise InvalidCurrentPassword()
        cmd.user.set_password(cmd.password)
