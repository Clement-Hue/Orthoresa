from django.db import models

# Create your models here.

class Rendez_vous(models.Model):
    nom = models.CharField(max_length=30)
    date =  models.DateTimeField()  
    commentaire = models.TextField(blank= True)

    def __str__(self):
        return self.date