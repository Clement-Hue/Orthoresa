from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.core.exceptions import ValidationError as DjangoException
from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.consumers import NEW_PATIENT
from Ortho_panel.models.parametre_ortho import ParametreOrtho
from Ortho_panel.models.horaire_jour import HoraireJour
from users.models.patient import Patient
from users.models.user import User
from users.services.tasks import send_resetPassword_email
from users.utils import decode_uid


@transaction.atomic
def create_patient(*,
                   self_inscription=True,
                   email: str,
                   password: str,
                   nom: str,
                   prenom: str,
                   numero_tel: str,
                   ortho: User,
                   is_active: bool = False
                   ) -> User:
    patient = create_user(email=email, password=password, nom=nom,
                          prenom=prenom, numero_tel=numero_tel, is_active=is_active)
    Patient.objects.create(patient=patient, ortho=ortho)
    # notification à l'ortho qu'un patient s'est inscrit par lui-même
    if self_inscription:
        channel_layer = get_channel_layer()
        pat = {
            "id": patient.id, "rdvDuration": str(patient.Patient.rdv_duration),
            "pseudo": patient.Patient.pseudo, "isActive": patient.is_active,
        }
        async_to_sync(channel_layer.group_send)(
            ortho.group_name, {
                "type": "ortho_notification",
                "event": NEW_PATIENT,
                "patient": pat
            }
        )
    return patient


@transaction.atomic
def create_ortho(*,
                 email: str,
                 password: str,
                 nom: str,
                 prenom: str,
                 numero_tel: str,
                 ) -> User:
    ortho = create_user(email=email, password=password, nom=nom,
                        prenom=prenom, numero_tel=numero_tel, is_ortho=True)
    lundi = HoraireJour.objects.create()
    mardi = HoraireJour.objects.create()
    mercredi = HoraireJour.objects.create()
    jeudi = HoraireJour.objects.create()
    vendredi = HoraireJour.objects.create()
    samedi = HoraireJour.objects.create()
    ParametreOrtho.objects.create(
        lundi=lundi, mardi=mardi, mercredi=mercredi, jeudi=jeudi, vendredi=vendredi,
        samedi=samedi, ortho=ortho)
    return ortho


def update_user(*,
                user: User,
                nom: str,
                prenom: str,
                email: str,
                numero_tel: str
                ) -> User:
    user.nom = nom.title()
    user.prenom = prenom.title()
    user.email = email
    user.numero_tel = numero_tel
    user.save()
    return user


def change_password(*,
                    user: User,
                    old_password: str,
                    new_password: str
                    ) -> User:
    if not user.check_password(old_password):
        raise ValidationError(
            {"oldPassword": "Le mot de passe actuel est incorrect"})
    try:
        validate_password(new_password, user)
    except DjangoException as e:
        raise ValidationError({"password": list(e.messages)})

    user.set_password(new_password)
    user.save()
    return user


def initiate_reset_password(*,
                            user: User
                            ) -> User:
    if not user.has_usable_password():
        raise ValidationError('password invalide')
    send_resetPassword_email.delay(user_id=user.id)
    return user


def reset_password(*,
                   password: str,
                   uid: str,
                   token: str
                   ) -> User:
    try:
        uid = decode_uid(uid)
        user = User.objects.get(pk=uid)
    except (User.DoesNotExist, ValueError, TypeError, OverflowError):
        raise ValidationError({"password": "Utilisateur inconnu"})

    is_token_valid = default_token_generator.check_token(user, token)
    if not is_token_valid:
        raise ValidationError({"password": "Page expiré"})

    try:
        validate_password(password, user)
    except DjangoException as e:
        raise ValidationError({"password": list(e.messages)})

    user.set_password(password)
    user.save()
    return user


def supprime_user(*,
                  user: User
                  ):
    user.delete()


def create_user(*,
                email: str,
                password: str = None,
                nom: str,
                prenom: str,
                numero_tel: str,
                is_ortho: bool = False,
                is_active: bool = False
                ) -> User:
    try:
        validate_password(password)
    except DjangoException as e:
        raise ValidationError({"password": list(e.messages)})

    user = User.objects.create(email=email, password=password, numero_tel=numero_tel,
                               nom=nom, prenom=prenom, is_ortho=is_ortho, is_active=is_active)
    return user