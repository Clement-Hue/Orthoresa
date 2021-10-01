from datetime import datetime

from django.db.models import Q
from pytz import timezone

from users.models import User
from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import RendezVous


def get_absence(*, ortho: User, date_debut:str, date_fin:str) -> Absence:
    return Absence.objects.filter(ortho=ortho, fin__gte=date_debut, debut__lte=date_fin)

def get_rendez_vous(*, ortho: User, date_debut:str, date_fin:str) -> RendezVous:
     return RendezVous.objects.select_related('patient__Patient').filter(
                patient__Patient__ortho=ortho, fin__gte=date_debut, debut__lte=date_fin
            )


def overlapping(Model,debut,fin,ortho,instance=None):
    """
    Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho
    :param Model: models de la base de donnée (Absence ou Rendez_vous)
    :param debut: date de début de l'événement
    :param fin: date de fin de l'événement
    :param ortho: orthophoniste lié à l'absence / rendez-vous en question
    :param instance: instance à mettre à jour lors d'update
    :retunrs: True si il y'a overlap, False sinon
    """
    if Model is Absence:
        ortho = Q(ortho=ortho)
    elif Model is RendezVous:
        ortho = Q(patient__Patient__ortho=ortho)
    else:
        raise ValueError("Le model doit être soit Absence, soit Rendez_vous")
    overlapping = Model.objects.filter(
        ortho,
        Q(debut__gt=debut, debut__lt=fin) |
        Q(fin__gt=debut, fin__lt=fin) |
        Q(debut__lte=debut,fin__gte=fin))
    if instance is not None and isinstance(instance, Model):
        overlapping = overlapping.exclude(id=instance.id)
    return overlapping.exists()


def get_notifications(ortho):
    """
    Renvoie le nombre de rendez-vous non confirmé dans le futur et le nombre de patients
    non activé
    """
    today = datetime.now(tz=timezone('Europe/Paris'))
    nb_newRdv = RendezVous.objects.filter(patient__Patient__ortho=ortho, confirme=False, debut__gte=today).count()
    nb_newPatient = User.objects.filter(is_active=False,Patient__ortho=ortho).count()
    list_notifications = {
        "nb_newRdv": nb_newRdv,
        "nb_newPatient": nb_newPatient
    } 
    return list_notifications