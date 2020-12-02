from django.db import transaction

from Ortho_panel.models import ParametreOrtho, HoraireJour


@transaction.atomic
def update_parametre(*,
                     parametre: ParametreOrtho,
                     nb_semaineOuverte_rdv: int,
                     lundi: HoraireJour,
                     mardi: HoraireJour,
                     mercredi: HoraireJour,
                     jeudi: HoraireJour,
                     vendredi: HoraireJour,
                     samedi: HoraireJour,
                     ) -> ParametreOrtho:
    parametre.nb_semaineOuverte_rdv = nb_semaineOuverte_rdv
    for key, value in lundi.items():
        setattr(parametre.lundi, key, value)
    for key, value in mardi.items():
        setattr(parametre.mardi, key, value)
    for key, value in mercredi.items():
        setattr(parametre.mercredi, key, value)
    for key, value in jeudi.items():
        setattr(parametre.jeudi, key, value)
    for key, value in vendredi.items():
        setattr(parametre.vendredi, key, value)
    for key, value in samedi.items():
        setattr(parametre.samedi, key, value)
    parametre.lundi.save()
    parametre.mardi.save()
    parametre.mercredi.save()
    parametre.jeudi.save()
    parametre.vendredi.save()
    parametre.samedi.save()
    parametre.save()
    return parametre
