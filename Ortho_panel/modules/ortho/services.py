from django.db import transaction

from users.models import User
from ..parametre.models import ParametreOrtho, HoraireJour
from ..user.services import create_user

@transaction.atomic()
def _create_ortho(prenom: str, nom: str, is_active: bool,  numero_tel: str,
                email: str, password: str) -> User:
    ortho_user = create_user(is_ortho=True, prenom=prenom, nom=nom, is_active=is_active,
                             numero_tel=numero_tel, email=email, password=password)
    lundi = HoraireJour.objects.create()
    mardi = HoraireJour.objects.create()
    mercredi = HoraireJour.objects.create()
    jeudi = HoraireJour.objects.create()
    vendredi = HoraireJour.objects.create()
    samedi = HoraireJour.objects.create()
    ParametreOrtho.objects.create(
        lundi=lundi, mardi=mardi, mercredi=mercredi, jeudi=jeudi, vendredi=vendredi,
        samedi=samedi, ortho=ortho_user)
    return ortho_user

def register_ortho(prenom: str, nom: str,  numero_tel: str,
                  email: str, password: str) -> User:
    ortho = _create_ortho(prenom=prenom, nom=nom, numero_tel=numero_tel, email=email,
                          password=password, is_active=False)
    return ortho