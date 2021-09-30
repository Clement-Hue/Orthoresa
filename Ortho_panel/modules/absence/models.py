from django.core.exceptions import ValidationError
from django.db import models

from users.models import User


class Absence(models.Model):
    class Meta:
        db_table = "absence"
    debut = models.DateTimeField(db_index=True)  
    fin = models.DateTimeField(db_index=True)  
    raison = models.CharField(max_length=50,blank= True,error_messages={
        "max_length":"La raison est trop longue"
    })
    ortho = models.ForeignKey(User,on_delete=models.CASCADE, default=1)

    def clean(self):
        if self.debut >= self.fin:
            raise ValidationError({'date': "La date de fin ne peut être avant la date de début"})

    def save(self, *args, **kwargs):
        self.full_clean(exclude=['ortho'])
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.debut.strftime('%H:%M') + '-' + self.fin.strftime('%H:%M')


