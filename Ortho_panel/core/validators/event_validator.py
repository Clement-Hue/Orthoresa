from django.db.models import Q
from rest_framework.exceptions import ValidationError
from Ortho_panel.core.querysets import overlapping
from django.apps import apps


def event_validator(debut, fin, ortho, event):
    Absence = apps.get_model("Ortho_panel", "Absence")
    RendezVous = apps.get_model("Ortho_panel", "RendezVous")
    if debut >= fin:
        raise ValidationError(
            "La date de fin ne peut être avant la date de début", code="end-before-start")
    if overlapping(RendezVous, debut, fin, ortho=Q(patient__details__ortho=ortho), event=event):
        raise ValidationError('Un rendez-vous est déjà présent à cette date', code="overlap")
    if overlapping(Absence, debut, fin, ortho=Q(ortho=ortho), event=event):
        raise ValidationError(
            'Une absence est déjà présente à cette date', code="overlap")
