from django.db import models
from users.models import User


class PatientManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(is_ortho=False)


class Patient(User):
    class Meta:
        proxy = True

    objects = PatientManager()
