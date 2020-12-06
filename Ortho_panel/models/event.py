from abc import abstractmethod, ABC
from datetime import datetime

from django.db import models
from django.db.models import Q
from rest_framework.exceptions import ValidationError

from users.models import User


class EventQuerySet(models.QuerySet, ABC):
    overlapping_error_message = ""

    @abstractmethod
    def _ortho_filter(self, ortho: User) -> Q:
        pass

    def overlapping_validation(self, debut: datetime, fin: datetime,
                               ortho: User = None
                               , event: 'Event' = None) -> None:
        ortho = self._ortho_filter(ortho)
        overlap = self.filter(
            ortho,
            Q(debut__gt=debut, debut__lt=fin) |
            Q(fin__gt=debut, fin__lt=fin) |
            Q(debut__lte=debut, fin__gte=fin))
        if event is not None:
            overlap = overlap.exclude(id=event.id)
        if overlap.exists():
            raise ValidationError(
                {'date': self.overlapping_error_message})


class Event(models.Model):
    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)

    class Meta:
        abstract = True

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError(
                {'date': "La date de fin ne peut être avant la date de début"})
