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

class Pause(models.Model):
    debut = models.TimeField()  
    fin = models.TimeField()  
    class Meta:
        unique_together = [['debut','fin']]
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')


class Disponibilite_journaliere(models.Model):
    jour = models.DateField()
    debut_journee = models.DateTimeField()  
    fin_journee = models.DateTimeField()  
    pause = models.ForeignKey(Pause,on_delete=models.CASCADE)
    ortho = models.ForeignKey(User,on_delete=models.CASCADE)
        
    def __str__(self):
        return self.jour