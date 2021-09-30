from factory.django import DjangoModelFactory

from Ortho_panel.modules.rendez_vous.models import Rendez_vous


class RdvFactory(DjangoModelFactory):
    class Meta:
        model = Rendez_vous

    commentaire = ""
    pris_par = Rendez_vous.Role.ORTHO
    confirme = False