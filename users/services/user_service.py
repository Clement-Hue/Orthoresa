from django.contrib.auth.tokens import default_token_generator
from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.models.horaire_jour import HoraireJour
from Ortho_panel.models.parametre_ortho import ParametreOrtho
from users.models import Patient, User, Ortho
from users.signals import patient_subscribe_event
from users.tasks import send_reset_password_email
from users.utils import decode_uid


@transaction.atomic
def patient_subscribe(*, email: str, password: str, nom: str, prenom: str,
                      numero_tel: str, ortho: User, is_active: bool = False
                      ) -> User:
    patient = _create_patient(email=email, password=password, nom=nom,
                              prenom=prenom,
                              numero_tel=numero_tel, ortho=ortho,
                              is_active=is_active)
    patient_subscribe_event.send_robust(sender=User, ortho=ortho,
                                        patient=patient)
    return patient


@transaction.atomic
def ortho_subscribe(*, email: str, password: str, nom: str, prenom: str,
                    numero_tel: str, ) -> User:
    ortho = _create_ortho(email, nom, numero_tel, password, prenom)
    return ortho


@transaction.atomic
def _create_ortho(email, nom, numero_tel, password, prenom):
    ortho = Ortho.objects.create_ortho(email=email, password=password,
                                     numero_tel=numero_tel,
                                     nom=nom, prenom=prenom)
    lundi = HoraireJour.objects.create()
    mardi = HoraireJour.objects.create()
    mercredi = HoraireJour.objects.create()
    jeudi = HoraireJour.objects.create()
    vendredi = HoraireJour.objects.create()
    samedi = HoraireJour.objects.create()
    ParametreOrtho.objects.create(
        lundi=lundi, mardi=mardi, mercredi=mercredi, jeudi=jeudi,
        vendredi=vendredi,
        samedi=samedi, ortho=ortho)
    return ortho


def update_user(*, user: User, nom: str, prenom: str, email: str,
                numero_tel: str) -> User:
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
    user.set_password(new_password)
    user.save()
    return user


def initiate_reset_password(*,
                            user: User
                            ) -> User:
    if not user.has_usable_password():
        raise ValidationError('mot de passe incorrect')
    send_reset_password_email.delay(user_id=user.id)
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

    user.set_password(password)
    user.save()
    return user


def supprime_user(*,
                  user: User
                  ):
    user.delete()


@transaction.atomic
def _create_patient(*, email: str, password: str, nom: str, prenom: str,
                    numero_tel: str, ortho: User,
                    is_active: bool = False) -> User:
    patient = User.objects.create(email=email, password=password,
                                  numero_tel=numero_tel,
                                  nom=nom, prenom=prenom, is_ortho=False,
                                  is_active=is_active)
    Patient.objects.create(patient=patient, ortho=ortho)
    return patient
