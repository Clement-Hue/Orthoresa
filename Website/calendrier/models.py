from django.db import models
from users.models import User 
import datetime

# Create your models here.

class Rendez_vous(models.Model):
    jour = models.DateField(default=datetime.date.today)
    debut = models.TimeField()  
    fin = models.TimeField() 
    commentaire = models.TextField(blank= True, null=True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)

    def __str__(self):
        return self.patient




