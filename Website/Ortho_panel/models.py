from django.db import models
from users.models import User,Patient
import datetime

class Absence(models.Model):
    debut = models.DateTimeField()  
    fin = models.DateTimeField()  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    class Meta:
        unique_together=[['debut','fin','ortho']]
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')

class Rendez_vous(models.Model):
    debut = models.DateTimeField()  
    fin = models.DateTimeField()  
    commentaire = models.TextField(blank= True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)
    confirme = models.BooleanField(default=False)

    class Meta:
        unique_together=[['debut','fin','patient']]

    def __str__(self):
        return  str(self.debut)
