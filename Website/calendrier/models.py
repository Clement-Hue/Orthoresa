from django.db import models
from users.models import User 
import datetime

# Create your models here.

class Rendez_vous(models.Model):
    jour = models.DateField()
    heure =  models.DateTimeField()  
    duration = models.DurationField(default='0d 00:30:00')
    commentaire = models.TextField(blank= True, null=True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)

    def __str__(self):
        return self.date




