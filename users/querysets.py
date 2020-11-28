from users.models import User
from django.core.exceptions import ValidationError


def get_user_from_email(*, email: str):
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        raise ValidationError({"email": "Cette adresse email n'est pas enregistré"})
    return user
