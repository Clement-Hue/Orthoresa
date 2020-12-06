from datetime import timedelta, datetime
from typing import List

from django.db import models
from django.db.models import Q
from pytz import timezone
from rest_framework.exceptions import ValidationError

from Ortho_panel.models.event import Event, EventQuerySet
from calendrier.utils import date_with_timezone
from users.models.user import User


class RendezVousQuerySet(EventQuerySet):
    overlapping_error_message = 'Un rendez-vous est déjà présent à cette date'

    def _ortho_filter(self, ortho: User) -> Q:
        return Q(patient__Patient__ortho=ortho)

    def get_ortho_rdv(self, ortho: User, date_debut: str, date_fin: str) -> \
            List[
                'Rendez_vous']:
        return self.select_related('patient__Patient').filter(
            patient__Patient__ortho=ortho, fin__gte=date_debut,
            debut__lte=date_fin
        )

    def liste_daily_rdv(self, ortho: User, annee: int, mois: int,
                        jour: int) -> 'Rendez_vous':
        """
        Liste des rendez-vous d'une ortho d'après un jour donnée
        :return: liste des rendez-vous
        """
        date_borne_inf = date_with_timezone(annee=annee, mois=mois, jour=jour)
        date_borne_sup = date_with_timezone(annee=annee, mois=mois,
                                            jour=jour) + timedelta(days=1)
        liste_rendez_vous = Rendez_vous.objects.filter(
            Q(patient__Patient__ortho=ortho),
            Q(debut__gt=date_borne_inf, debut__lt=date_borne_sup)
            | Q(fin__gt=date_borne_inf, fin__lt=date_borne_sup)
            | Q(debut__lt=date_borne_inf, fin__gt=date_borne_sup)).values(
            "debut",
            "fin")
        return liste_rendez_vous

    def get_patient_rdv(self, patient: User, ) -> 'Rendez_vous':
        """
        Liste des rendez-vous que le patient aura prochainement
        :param patient: patient
        :return: liste des futurs rendez-vous du patient
        """
        return self.filter(patient=patient,
                           debut__gte=datetime.now(
                               tz=timezone(
                                   'Europe/Paris'))).order_by("debut")


class Rendez_vous(Event):
    class Role(models.TextChoices):
        ORTHO = "Ortho"
        PATIENT = "Patient"

    commentaire = models.TextField(blank=True)
    patient = models.ForeignKey(User, on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)
    pris_par = models.CharField(max_length=10, choices=Role.choices,
                                default=Role.ORTHO)

    DUREE_RDV_DEFAULT = timedelta(minutes=30)
    objects = RendezVousQuerySet.as_manager()

    def set_confirme(self, value):
        if self.confirme is True and value is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous')
        self.confirme = value

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['patient'])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.patient.nom
