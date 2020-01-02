from django.db import models
from users.models import User 
import datetime

# Create your models here.

class Rendez_vous(models.Model):
    debut =  models.DateTimeField()  
    fin =  models.DateTimeField()  
    commentaire = models.TextField(blank= True, null=True)
    patient = models.ForeignKey(User,on_delete=models.CASCADE)

    def __str__(self):
        return self.date




