from rest_framework.exceptions import ValidationError

from api.modules.user.models import User


def get_user_from_email(email: str):
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        raise ValidationError(
            {"email": "Cette adresse email n'est pas enregistré"})
    return user
