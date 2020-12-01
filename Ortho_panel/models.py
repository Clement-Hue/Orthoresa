from datetime import timedelta

from django.core.validators import MaxValueValidator
from django.db import models
from rest_framework.exceptions import ValidationError

from users.model.user import User


class Absence(models.Model):
    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)
    raison = models.CharField(max_length=50, blank=True, error_messages={
        "max_length": "La raison est trop longue"
    })
    ortho = models.ForeignKey(User, on_delete=models.CASCADE, default=1)

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError({'date': "La date de fin ne peut être avant la date de début"})

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['ortho'])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')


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


class ParametreOrtho(models.Model):
    """
    Définie les horaires par défault de l'orthophoniste: début,fin de jouréne / pause du
    midi / jour de travail
    """
    nb_semaineOuverte_rdv = models.PositiveSmallIntegerField(MaxValueValidator(8), default=3)
    lundi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="lundi")
    mardi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="mardi")
    mercredi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="mercredi")
    jeudi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="jeudi")
    vendredi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="vendredi")
    samedi = models.OneToOneField(HoraireJour, on_delete=models.CASCADE, related_name="samedi")
    ortho = models.OneToOneField(User, on_delete=models.CASCADE, primary_key=True,
                                 related_name="param")

    def save(self, *args, **kwargs):
        self.full_clean(
            exclude=["ortho", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"])
        super().save(*args, **kwargs)

    def __str__(self):
        return self.ortho.nom
