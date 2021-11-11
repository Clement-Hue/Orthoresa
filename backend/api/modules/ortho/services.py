from django.db import transaction

from .models import Ortho
from ..parametre.models import ParametreOrtho, HoraireJour


@transaction.atomic()
def _create_ortho(prenom: str, nom: str, is_active: bool, numero_tel: str,
                  email: str, password: str) -> Ortho:
    ortho = Ortho(prenom=prenom, nom=nom, is_active=is_active,
                  numero_tel=numero_tel, email=email)
    ortho.validate_and_set_password(password)
    ortho.clean_and_create()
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


def register_ortho(prenom: str, nom: str, numero_tel: str,
                   email: str, password: str) -> Ortho:
    ortho = _create_ortho(prenom=prenom, nom=nom, numero_tel=numero_tel,
                          email=email,
                          password=password, is_active=False)
    return ortho
