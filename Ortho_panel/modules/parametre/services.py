from typing import Dict

from django.db import transaction
from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.parametre.models import HoraireJour


@transaction.atomic
def update_parametre(param, nb_smaine_ouverte_rdv: int, jours: Dict[str, HoraireJour]):
    param.nb_semaine_ouverte_rdv = nb_smaine_ouverte_rdv
    list_jour = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
    for jour in list_jour:
        jour_instance = getattr(param, jour)
        data = jours.get(jour, jour_instance)
        for key, value in data.items():
            setattr(jour_instance, key, value)
        try:
            jour_instance.full_clean()
            jour_instance.save()
        except ValidationError as e:
            raise ValidationError({jour: e})
    param.full_clean(validate_unique=False)
    param.save()
