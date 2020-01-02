from django.db import models
from users.models import User
import datetime

# Create your models here.
class Plage_horaire(models.Model):
    jour = models.DateField(default=datetime.date.today)
    debut = models.TimeField()  
    fin = models.TimeField()  
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')
