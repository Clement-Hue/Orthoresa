from datetime import timedelta

from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.core.exceptions import ValidationError
from django.db import models

from Ortho_panel.core.querysets import get_nb_new_rdv
from Ortho_panel.modules.patient.models import Patient
from Ortho_panel.modules.event.models import EventModel
from users.models import User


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

    def clean_confirme(self, value, old_value):
        if old_value is True and value is False:
            raise ValidationError('On ne peut déconfirmer un rendez-vous', code='unconfirmed')
        return value

    def get_owner(self):
        return self.patient.details.ortho

    def owner(self, user: User):
        return self.patient.id == user.id or self.patient.details.ortho.id == user.id

    def __str__(self):
        return self.patient.nom

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        ortho = self.patient.details.ortho
        channel_layer = get_channel_layer()
        async_to_sync(channel_layer.group_send)(
            ortho.group_name,
            {
                "type": "notification_counter",
            }
        )
