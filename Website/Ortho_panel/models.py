from django.db import models
from users.models import User,Patient
import datetime

class Absence(models.Model):
    debut = models.DateTimeField()  
    fin = models.DateTimeField()  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)
    
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['debut','ortho'],name="debut overlap"),
            models.UniqueConstraint(fields=['fin','ortho'],name='fin overlap')
        ]

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')

class Rendez_vous(models.Model):
    debut = models.DateTimeField()  
    fin = models.DateTimeField()  
    commentaire = models.TextField(blank= True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['debut','patient'],name="debut rdv overlap"),
            models.UniqueConstraint(fields=['fin','patient'],name='fin rdv overlap')
        ]

    def __str__(self):
        return  str(self.debut)
