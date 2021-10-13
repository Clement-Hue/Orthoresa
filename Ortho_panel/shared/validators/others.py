from datetime import timedelta

from rest_framework.exceptions import ValidationError


def numero_tel_validator(value):
    if value and not value.isdigit():
        raise ValidationError('le numéro de téléphone est incorrect')


def rdv_duration_validator(value):
    durations = [
        timedelta(minutes=15), timedelta(minutes=30),
        timedelta(minutes=45), timedelta(minutes=60),
        timedelta(hours=1, minutes=15), timedelta(hours=1, minutes=30),
        timedelta(hours=1, minutes=45), timedelta(hours=2)
    ]
    if value not in durations:
        raise ValidationError("Durée invalide")
