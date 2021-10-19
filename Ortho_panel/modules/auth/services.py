from django.contrib.auth.tokens import default_token_generator
from django.utils.encoding import DjangoUnicodeDecodeError
from rest_framework.exceptions import ValidationError

from users.models import User
from users.utils import decode_uid
from .querysets import get_user_from_email
from .tasks import send_forget_password_email


def forget_password(email: str):
    user = get_user_from_email(email)
    send_forget_password_email.delay(user_id=user.id)


def reset_password(password: str, uid: str, token: str):
    try:
        uid = decode_uid(uid)
        user = User.objects.get(pk=uid)
    except (User.DoesNotExist, ValueError, TypeError, DjangoUnicodeDecodeError):
        raise ValidationError({"password": "Utilisateur inconnu"})
    is_token_valid = default_token_generator.check_token(user, token)
    if not is_token_valid:
        raise ValidationError({"password": "Page expiré"})
    user.password = password
    user.clean_fields()
    user.set_password(password)
    user.save()
