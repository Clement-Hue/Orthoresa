from django.db import models
from users.models import User
import datetime

# Create your models here.
class Absence(models.Model):
    debut = models.DateTimeField()  
    fin = models.DateTimeField()  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')
