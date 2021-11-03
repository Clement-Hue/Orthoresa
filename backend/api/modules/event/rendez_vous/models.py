from datetime import timedelta

from django.core.exceptions import ValidationError
from django.db import models

from api.modules.event.models import EventModel
from api.modules.patient.models import Patient
from api.modules.user.models import User


class RendezVous(EventModel):
    class Meta:
        db_table = "rendez_vous"

    class Role(models.TextChoices):
        ORTHO = "Ortho"
        PATIENT = "Patient"

    commentaire = models.TextField(blank=True)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)
    pris_par = models.CharField(max_length=10, choices=Role.choices,
                                default=Role.ORTHO)

    DUREE_RDV_DEFAULT = timedelta(minutes=30)

    @property
    def ortho(self):
        return self.patient.details.ortho

    def clean_confirme(self, value, old_value):
        if old_value is True and value is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous',
                                  code='unconfirmed')
        return value

    def get_owner(self):
        return self.patient.details.ortho

    def owner(self, user: User):
        return self.patient.id == user.id or self.patient.details.ortho.id == user.id

    def __str__(self):
        return self.patient.nom
