from app.core.exceptions import UnAuthorized, InvalidCurrentPassword
from app.core.tokens import RefreshToken
from app.core.unit_of_work import uow
from app.modules.user.models import User
from app.modules.user.password_service import update_user_password


def delete_account(user: User):
    uow.delete(user)


def get_access_and_refresh_token(email: str, password: str):
    user = uow.user.get_by_email(email=email)
    if not user:
        raise UnAuthorized(message="Cette adresse email n'est pas enregistré", type="unknown.email")
    if not user.verify_password(password):
        raise UnAuthorized(message="Mot de passe incorrect", type="invalid.password")
    update_user_password(user=user, plain_password=password)
    refresh = RefreshToken.create(user)
    return {"refresh": str(refresh), 'access': str(refresh.access_token)}


def change_user_info(user: User, firstname: str, lastname: str, email: str, phone_number: str):
    user.firstname = firstname
    user.lastname = lastname
    user.email = email
    user.phone_number = phone_number


def change_password(user: User, old_password: str, password: str):
    if not user.verify_password(old_password):
        raise InvalidCurrentPassword()
    user.set_password(password)
