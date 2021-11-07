from rest_framework.exceptions import ValidationError

from api.modules.user.models import User


def update_user(user: User, prenom: str, nom: str, numero_tel: str,
                email: str):
    user.prenom = prenom
    user.nom = nom
    user.numero_tel = numero_tel
    user.email = email
    user.clean_and_save()


def change_password(user: User, password: str, old_password: str):
    if not user.check_password(old_password):
        raise ValidationError(
            {"old_password": "Le mot de passe actuel est incorrect"},
            code='invalid-current-password')
    user.validate_and_set_password(password)
    user.save()
