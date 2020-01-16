from django.db import models
from users.models import User,Patient
import datetime

class Absence(models.Model):
    debut = models.DateTimeField(db_index=True)  
    fin = models.DateTimeField(db_index=True)  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')

class Rendez_vous(models.Model):
    debut = models.DateTimeField(db_index=True)  
    fin = models.DateTimeField(db_index=True)  
    commentaire = models.TextField(blank= True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)


    def __str__(self):
        return  self.patient
