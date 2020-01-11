from django.db import models
from users.models import User,Patient
import datetime

class Absence(models.Model):
    debut = models.DateTimeField(unique = True)  
    fin = models.DateTimeField(unique = True)  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')

class Rendez_vous(models.Model):
    jour = models.DateField(default=datetime.date.today)
    debut = models.TimeField()  
    fin = models.TimeField() 
    commentaire = models.TextField(blank= True, null=True)
    patient = models.ForeignKey(Patient,on_delete=models.CASCADE)

    def __str__(self):
        return self.patient
