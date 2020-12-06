from datetime import timedelta
from typing import List

from django.db import models
from django.db.models import Q

from Ortho_panel.models.event import Event, EventQuerySet
from calendrier.utils import date_with_timezone
from users.models.user import User


class AbsenceQuerySet(EventQuerySet):
    overlapping_error_message = 'Une absence est déjà présente à cette date'

    def _ortho_filter(self, ortho: User) -> Q:
        return Q(ortho=ortho)

    def get_ortho_absence(self, ortho: User, date_debut: str,
                          date_fin: str) -> List['Absence']:
        return self.filter(ortho=ortho, fin__gte=date_debut,
                           debut__lte=date_fin)

    def liste_daily_absences(self, ortho: User, annee: int, mois: int,
                             jour: int) -> 'Absence':
        """
        Liste des absences d'une ortho d'après un jour donnée
        :return: liste des absences
        """
        date_borne_inf = date_with_timezone(annee=annee, mois=mois, jour=jour)
        date_borne_sup = date_with_timezone(annee=annee, mois=mois,
                                            jour=jour) + timedelta(days=1)
        return self.filter(
            Q(ortho=ortho),
            Q(debut__gt=date_borne_inf, debut__lt=date_borne_sup)
            | Q(fin__gt=date_borne_inf, fin__lt=date_borne_sup)
            | Q(debut__lt=date_borne_inf, fin__gt=date_borne_sup)).values(
            "debut",
            "fin")


class Absence(Event):
    raison = models.CharField(max_length=50, blank=True, error_messages={
        "max_length": "La raison est trop longue"
    })
    ortho = models.ForeignKey(User, on_delete=models.CASCADE, default=1)
    objects = AbsenceQuerySet.as_manager()

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['ortho'])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M') \
               + " ortho: " + self.ortho.nom
