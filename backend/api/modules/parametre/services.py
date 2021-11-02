from typing import Dict

from django.db import transaction
from rest_framework.exceptions import ValidationError

from api.modules.parametre.models import HoraireJour, ParametreOrtho


@transaction.atomic
def update_parametre(param: ParametreOrtho, nb_smaine_ouverte_rdv: int,
                     jours: Dict[str, HoraireJour]):
    param.nb_semaine_ouverte_rdv = nb_smaine_ouverte_rdv
    list_jour = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
    for jour in list_jour:
        jour_instance = getattr(param, jour)
        data = jours.get(jour, jour_instance)
        for key, value in data.items():
            setattr(jour_instance, key, value)
        try:
            jour_instance.clean_and_save()
        except ValidationError as e:
            raise ValidationError({jour: e})
    param.clean_and_save(exclude=list_jour)
