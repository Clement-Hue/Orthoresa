from datetime import timedelta

from django.core.exceptions import ValidationError
from django.db import models

from users.models import User


class RendezVous(models.Model):
    class Meta:
        db_table = "rendez_vous"

    class Role(models.TextChoices):
        ORTHO = "Ortho"
        PATIENT = "Patient"
    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)
    commentaire = models.TextField(blank= True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)
    pris_par= models.CharField(max_length=10, choices=Role.choices, default=Role.ORTHO)

    DUREE_RDV_DEFAULT = timedelta(minutes=30)

    def owner(self, user: User):
        return self.patient.id == user.id or self.patient.Patient.ortho.id == user.id

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError("La date de fin ne peut être avant la date de début")

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)

    def __str__(self):
        return  self.patient.nom