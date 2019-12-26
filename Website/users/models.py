from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager

# Create your models here.

class User(AbstractBaseUser):
    nom = models.CharField(max_length=20)
    prenom = models.CharField(max_length=20)
    email = models.EmailField(unique=True, max_length = 255)
    is_active = models.BooleanField(default=True)
    admin = models.BooleanField(default=False)
    date_inscription = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'

    @property
    def nom():
        return self.nom

    @property
    def prenom():
        return self.prenom

    @property
    def email():
        return self.email

    @property
    def is_admin(self):
        return self.admin

    @property
    def is_active():
        return self.is_active

    def __str__(self):
        return self.nom