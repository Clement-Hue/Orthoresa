from datetime import datetime

from django.db.models import Q
from pytz import timezone

from users.models import User
from django.apps import apps


def overlapping(Model, debut, fin, ortho, event=None):
    """
    Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho
    :param Model: models de la base de donnée (EventModel)
    :param debut: date de début de l'événement
    :param fin: date de fin de l'événement
    :param ortho: orthophoniste lié à l'absence / rendez-vous en question
    :param event: instance à mettre à jour lors d'update
    :retunrs: True si il y'a overlap, False sinon
    """
    overlapping = Model.objects.filter(
        ortho,
        Q(debut__gt=debut, debut__lt=fin) |
        Q(fin__gt=debut, fin__lt=fin) |
        Q(debut__lte=debut, fin__gte=fin))
    if event is not None and isinstance(event, Model):
        overlapping = overlapping.exclude(id=event.id)
    return overlapping.exists()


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
