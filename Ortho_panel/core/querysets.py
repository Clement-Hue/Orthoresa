from datetime import datetime

from pytz import timezone

from users.models import User
from django.apps import apps


def get_notifications(ortho):
    """
    Renvoie le nombre de rendez-vous non confirmé dans le futur et le nombre de patients
    non activé
    """
    RendezVous = apps.get_model("Ortho_panel", "RendezVous")
    today = datetime.now(tz=timezone('Europe/Paris'))
    nb_newRdv = RendezVous.objects.filter(patient__details__ortho=ortho, confirme=False, debut__gte=today).count()
    nb_newPatient = User.objects.filter(is_active=False, details__ortho=ortho).count()
    list_notifications = {
        "nb_newRdv": nb_newRdv,
        "nb_newPatient": nb_newPatient
    }
    return list_notifications
