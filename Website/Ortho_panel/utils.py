from django.db.models import Q
from .models import Absence,Rendez_vous



def overlapping(Model,validated_data,ortho,instance=None):
    """
    Check si il n'y a pas chevauchement avec une absence ou rdv avec l'agenda de l'ortho
    :param Model: models de la base de donnée (Absence ou Rendez_vous)
    :param validated_data: data envoyé au serveur lors de création ou update
    :param ortho: orthophoniste lié à l'absence / rendez-vous en question
    :param instance: instance à mettre à jour lors d'update
    :retunrs: True si il y'a overlap, False sinon
    """
    if Model is Absence:
        ortho = Q(ortho=ortho)
    elif Model is Rendez_vous:
        ortho = Q(patient__Patient__ortho=ortho)
    else:
        raise ValueError("Le model doit être soit Absence, soit Rendez_vous")
    overlapping = Model.objects.filter(
        ortho,
        Q(debut__gt=validated_data['debut'], debut__lt=validated_data['fin']) |
        Q(fin__gt=validated_data['debut'], fin__lt=validated_data['fin']) |
        Q(debut__lte=validated_data['debut'],fin__gte=validated_data['fin']))
    if instance is not None:
        overlapping = overlapping.exclude(id=instance.id)
    return overlapping.count() > 0
