from django.db import models
from rest_framework.exceptions import ValidationError


class HoraireJour(models.Model):
    jourOnOff = models.BooleanField(default=True)
    debut_jour = models.TimeField(default='09:00')
    fin_jour = models.TimeField(default='18:00')
    debutPause_midi = models.TimeField(default='12:00')
    finPause_midi = models.TimeField(default='14:00')

    def clean(self):
        if not self.debut_jour <= self.debutPause_midi <= self.finPause_midi <= self.fin_jour:
            raise ValidationError({self.id: 'Heures incorrectes'})

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return str(self.id)
