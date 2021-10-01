from rest_framework.exceptions import ValidationError

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.shared.querysets import overlapping


class OverlappingValidator:
    """
    Valide si un rendez-vous ou absence n'en chevauche pas un autre
    """
    requires_context = True

    def __init__(self, start_field="debut", end_field="fin",
                 ortho_field='ortho', ):
        self.start_field = start_field
        self.end_field = end_field
        self.ortho_field = ortho_field

    def __call__(self, attrs, serializer):
        debut = attrs[self.start_field]
        fin = attrs[self.end_field]
        ortho = attrs[self.ortho_field]
        if overlapping(RendezVous, debut, fin, ortho, serializer.instance):
            raise ValidationError(
                {'date': 'Un rendez-vous est déjà présent à cette date'})
        if overlapping(Absence, debut, fin, ortho, serializer.instance):
            raise ValidationError(
                {'date': 'Une absence est déjà présente à cette date'})


class StartEndDateValidator:
    """
    Valide si le début est bien avant la fin
    """

    def __init__(self, start_field="debut", end_field="fin" ):
        self.start_field = start_field
        self.end_field = end_field

    def __call__(self, attrs):
        if attrs["debut"] >= attrs["fin"]:
            raise ValidationError(
                "La date de fin ne peut être avant la date de début")
