from datetime import timedelta

from django.db import models

from api.core.models import BaseModel
from api.core.validators.others import rdv_duration_validator
from api.modules.user.models import User


class PatientManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(is_ortho=False)


class Patient(User):
    class Meta:
        proxy = True

    objects = PatientManager()

    @property
    def ortho(self):
        return self.details.ortho


class PatientDetails(BaseModel):
    class Meta:
        db_table = "patient_details"

    patient = models.OneToOneField(
        User, on_delete=models.CASCADE, primary_key=True,
        related_name='details')
    ortho = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name='patients')
    rdv_duration = models.DurationField(default=timedelta(minutes=30),
                                        validators=[rdv_duration_validator])
    pseudo = models.CharField(default='', max_length=255)


    def __str__(self):
        return self.patient.nom

    def clean_pseudo(self, value, old_value):
        if not value:
            return f"{self.patient.prenom} {self.patient.nom}"
        return value
