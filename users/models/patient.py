from datetime import timedelta

from django.db import models

# Create your models here.
from users.models.user import User


class Patient(models.Model):
    patient = models.OneToOneField(
        User, on_delete=models.CASCADE, primary_key=True, related_name='Patient')
    ortho = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='Ortho')
    rdv_duration = models.DurationField(default=timedelta(minutes=30))
    pseudo = models.CharField(default='', max_length=255)

    def __str__(self):
        return self.patient.nom

    def save(self, *args, **kwargs):
        if self.pseudo == '':
            self.pseudo = f"{self.patient.prenom} {self.patient.nom}"
        super().save(*args, **kwargs)
