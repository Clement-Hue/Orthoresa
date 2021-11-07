from django.db.models import Q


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
