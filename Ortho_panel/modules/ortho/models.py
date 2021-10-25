from django.db import models

from users.models import User


class OrthoManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(is_ortho=True)


class Ortho(User):
    class Meta:
        proxy = True

    objects = OrthoManager()

    def save(self, *args, **kwargs):
        self.is_ortho = True
        super().save(*args, **kwargs)
