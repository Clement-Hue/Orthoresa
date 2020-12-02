from datetime import timedelta

from django.db import models
from rest_framework.exceptions import ValidationError

from users.models.user import User


class Rendez_vous(models.Model):
    class Role(models.TextChoices):
        ORTHO = "Ortho"
        PATIENT = "Patient"

    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)
    commentaire = models.TextField(blank=True)
    patient = models.ForeignKey(User, on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)
    pris_par = models.CharField(max_length=10, choices=Role.choices, default=Role.ORTHO)

    DUREE_RDV_DEFAULT = timedelta(minutes=30)

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError({'date': "La date de fin ne peut être avant la date de début"})

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['patient'])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.patient.nom
