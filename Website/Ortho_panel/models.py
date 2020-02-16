from django.db import models
from users.models import User,Patient
from django.core.exceptions import ValidationError 
from django.core.validators import MaxValueValidator, MinValueValidator
from datetime import timedelta

class Absence(models.Model):
    debut = models.DateTimeField(db_index=True)  
    fin = models.DateTimeField(db_index=True)  
    raison = models.CharField(max_length=40,blank= True)
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError("La fin ne peut être avant le début")

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['ortho'])
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')

class Rendez_vous(models.Model):
    debut = models.DateTimeField(db_index=True)  
    fin = models.DateTimeField(db_index=True)  
    commentaire = models.TextField(blank= True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)

    DUREE_RDV_DEFAULT = timedelta(minutes=30) 

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError("La fin ne peut être avant le début")

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['patient'])
        super().save(*args, **kwargs)

    def __str__(self):
        return  self.patient.nom


class ParametreOrtho(models.Model):
    """
    Définie les horaires par défault de l'orthophoniste: début,fin de jouréne / pause du
    midi / jour de travail
    """
    debut_jour = models.TimeField(default='09:00')
    fin_jour = models.TimeField(default='18:00')
    debutPause_midi = models.TimeField(default='12:00')
    finPause_midi = models.TimeField(default='14:00')
    nb_semaineOuverte_rdv = models.PositiveSmallIntegerField(MaxValueValidator(4),default=3)
    lundi = models.BooleanField(default=True)
    mardi = models.BooleanField(default=True)
    mercredi = models.BooleanField(default=True)
    jeudi = models.BooleanField(default=True)
    vendredi = models.BooleanField(default=True)
    samedi = models.BooleanField(default=False)
    ortho = models.OneToOneField(User,on_delete=models.CASCADE,primary_key=True, related_name="horaire")

    def clean(self):
        if not self.debut_jour < self.debutPause_midi < self.finPause_midi < self.fin_jour:
            raise ValidationError('Heures incorrectes')

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['ortho'])
        super().save(*args, **kwargs)

    def __str__(self):
        return  self.ortho