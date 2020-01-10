from django.db import models
from users.models import User
from django.db.models import Q
import datetime

# Create your models here.
class Absence(models.Model):
    debut = models.DateTimeField(unique = True)  
    fin = models.DateTimeField(unique = True)  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')
