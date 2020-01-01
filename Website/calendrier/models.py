from django.db import models
from users.models import User 

# Create your models here.

class Rendez_vous(models.Model):
    jour = models.DateField()
    heure =  models.DateTimeField()  
    duration = models.DurationField(default='0d 00:30:00')
    commentaire = models.TextField(blank= True, null=True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)

    def __str__(self):
        return self.date


### Ortho ####

class Plage_horaire(models.Model):
    debut = models.TimeField()  
    fin = models.TimeField()  
    class Meta:
        unique_together = [['debut','fin']]
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')


class Jour_disponible(models.Model):
    jour = models.DateField()
    plage_horaire = models.ManyToManyField(Plage_horaire)
    ortho = models.ForeignKey(User,on_delete=models.CASCADE)
        
    def __str__(self):
        return self.jour