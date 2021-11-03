from datetime import datetime

import pytz
from django.apps import apps

from api.modules.user.models import User


def get_nb_new_rdv(ortho):
    RendezVous = apps.get_model("api", "RendezVous")
    today = datetime.now(tz=pytz.UTC)
    return RendezVous.objects.filter(patient__details__ortho=ortho,
                                     confirme=False, debut__gte=today).count()


def get_nb_new_patient(ortho):
    return User.objects.filter(is_active=False, details__ortho=ortho).count()


def get_notifications(ortho):
    """
    Renvoie le nombre de rendez-vous non confirmé dans le futur et le nombre de patients
    non activé
    """
    nb_newRdv = get_nb_new_rdv(ortho)
    nb_newPatient = get_nb_new_patient(ortho)
    list_notifications = {
        "nb_newRdv": nb_newRdv,
        "nb_newPatient": nb_newPatient
    }
    return list_notifications
