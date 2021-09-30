from factory.django import DjangoModelFactory

from Ortho_panel.modules.absence.models import Absence


class AbsenceFactory(DjangoModelFactory):
    class Meta:
        model = Absence

    raison = ""