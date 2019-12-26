from django.db import models

# Create your models here.

class Users(models.Model):
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    email = models.EmailField()
    adresse = models.CharField(max_length=100)
    password = models.CharField(max_length=300)

    def __str__(self):
        return self.nom