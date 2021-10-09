from rest_framework.exceptions import ValidationError


def numero_tel_validator( value):
    if value and not value.isdigit():
        raise ValidationError('le numéro de téléphone est incorrect')