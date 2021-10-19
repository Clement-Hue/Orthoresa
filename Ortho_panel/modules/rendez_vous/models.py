from datetime import timedelta

from django.core.exceptions import ValidationError
from django.db import models

from Ortho_panel.modules.patient.models import Patient
from Ortho_panel.shared.models import BaseModel
from Ortho_panel.shared.validators.event_validator import event_validator
from users.models import User


class RendezVous(BaseModel):
    class Meta:
        db_table = "rendez_vous"

    class Role(models.TextChoices):
        ORTHO = "Ortho"
        PATIENT = "Patient"

    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)
    commentaire = models.TextField(blank=True)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)
    pris_par = models.CharField(max_length=10, choices=Role.choices,
                                default=Role.ORTHO)

    DUREE_RDV_DEFAULT = timedelta(minutes=30)

    def clean_confirme(self,value, old_value):
        if old_value is True and value is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous', code='unconfirmed')
        return value


    def clean(self):
        ortho = self.patient.details.ortho
        event_validator(self.debut, self.fin, ortho, self)

    def owner(self, user: User):
        return self.patient.id == user.id or self.patient.details.ortho.id == user.id

    def __str__(self):
        return self.patient.nom
