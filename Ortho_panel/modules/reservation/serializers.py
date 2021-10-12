from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.rendez_vous.serializers import RdvSerializer


class ReservationSerializer(RdvSerializer):
    class Meta:
        model = RendezVous
        fields = ['id', "debut", "fin", "confirme", "pris_par"]