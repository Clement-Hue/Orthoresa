from factory.django import DjangoModelFactory

from Ortho_panel.modules.rendez_vous.models import RendezVous


class RdvFactory(DjangoModelFactory):
    class Meta:
        model = RendezVous

    commentaire = ""
    pris_par = RendezVous.Role.ORTHO
    confirme = False