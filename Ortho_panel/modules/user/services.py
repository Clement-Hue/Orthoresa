from rest_framework.exceptions import ValidationError

from users.models import User

def update_user(user:User, prenom: str, nom:str,  numero_tel: str,
                email: str):
    user.prenom = prenom
    user.nom = nom
    user.numero_tel = numero_tel
    user.email = email
    user.clean_and_save()

def create_user(prenom: str, nom: str, is_active: bool, is_ortho: bool, numero_tel: str,
                email: str, password: str):
    user = User(prenom=prenom, nom=nom, is_active=is_active,
                          is_ortho=is_ortho, numero_tel=numero_tel, email=email, password=password)
    user.full_clean()
    user.set_password(password)
    user.save(force_insert=True)
    return user


def change_password(user: User, password: str, old_password: str):
    if not user.check_password(old_password):
        raise ValidationError({"old_password": "Le mot de passe actuel est incorrect"}, code='invalid-current-password')
    user.password = password
    user.clean_fields()
    user.set_password(password)
    user.save()
