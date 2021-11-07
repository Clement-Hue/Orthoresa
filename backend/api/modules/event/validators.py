from django.apps import apps
from django.db.models import Q
from rest_framework.exceptions import ValidationError

from .querysets import overlapping


def period_validator(debut, fin):
    if debut >= fin:
        raise ValidationError(
            "La date de fin ne peut être avant la date de début",
            code="end-before-start")


def overlapping_validator(debut, fin, ortho, event):
    Absence = apps.get_model("api", "Absence")
    RendezVous = apps.get_model("api", "RendezVous")
    if overlapping(RendezVous, debut, fin,
                   ortho=Q(patient__details__ortho=ortho), event=event):
        raise ValidationError('Un rendez-vous est déjà présent à cette date',
                              code="overlap")
    if overlapping(Absence, debut, fin, ortho=Q(ortho=ortho), event=event):
        raise ValidationError(
            'Une absence est déjà présente à cette date', code="overlap")
