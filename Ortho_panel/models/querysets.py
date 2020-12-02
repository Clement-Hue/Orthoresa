from datetime import datetime
from typing import Union, Dict

from django.db.models import Q
from pytz import timezone

from Ortho_panel.models.absence import Absence
from Ortho_panel.models.rendez_vous import Rendez_vous
from users.models.user import User


def get_absence(*, ortho: User, dateDebut: str, dateFin: str) -> Absence:
    return Absence.objects.filter(ortho=ortho, fin__gte=dateDebut, debut__lte=dateFin)


def get_rdv(*, ortho: User, dateDebut: str, dateFin: str) -> Rendez_vous:
    return Rendez_vous.objects.select_related('patient__Patient').filter(
        patient__Patient__ortho=ortho, fin__gte=dateDebut, debut__lte=dateFin
    )


def overlapping(Model: Union[Absence, Rendez_vous], debut: str, fin: str, ortho: User,
                instance=None) -> bool:
    """
    Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho
    :param Model: models de la base de donnée (Absence ou Rendez_vous)
    :param debut: date de début de l'événement
    :param fin: date de fin de l'événement
    :param ortho: orthophoniste lié à l'absence / rendez-vous en question
    :param instance: instance à mettre à jour lors d'update
    :retunrs: True si il y'a overlap, False sinon
    """
    if Model is not Absence or Model is not Rendez_vous:
        raise TypeError("variable model invalide, doit être Absence ou Rendez_vous")
    if Model is Absence:
        ortho = Q(ortho=ortho)
    elif Model is Rendez_vous:
        ortho = Q(patient__Patient__ortho=ortho)
    overlap = Model.objects.filter(
        ortho,
        Q(debut__gt=debut, debut__lt=fin) |
        Q(fin__gt=debut, fin__lt=fin) |
        Q(debut__lte=debut, fin__gte=fin))
    if instance is not None:
        overlap = overlap.exclude(id=instance.id)
    return overlap.exists()


def get_notifications(ortho: User) -> Dict[str, int]:
    """
    Renvoie le nombre de rendez-vous non confirmé dans le futur et le nombre de patients
    non activé
    """
    today = datetime.now(tz=timezone('Europe/Paris'))
    nb_new_rdv = Rendez_vous.objects.filter(patient__Patient__ortho=ortho, confirme=False,
                                            debut__gte=today).count()
    nb_new_patient = User.objects.filter(is_active=False, Patient__ortho=ortho).count()
    list_notifications = {
        "nb_newRdv": nb_new_rdv,
        "nb_newPatient": nb_new_patient
    }
    return list_notifications
