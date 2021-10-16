from rest_framework import serializers

from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.reservation.service import prise_de_rdv, annulation_rdv
from users.models import User

RDV_CREATED = "RDV_CREATED"


class ReservationSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField(read_only=True)
    pris_par = serializers.CharField(default=RendezVous.Role.PATIENT)
    confirme = serializers.BooleanField(default=False)
    patient = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    def create(self, validated_data):
        rdv = prise_de_rdv(patient=validated_data.get("patient"), debut=validated_data.get("debut"))
        return rdv

class OpenDaysSerializer(serializers.Serializer):
    class DaySerializer(serializers.Serializer):
        jour_on_off = serializers.BooleanField()
    lundi = DaySerializer()
    mardi = DaySerializer()
    mercredi = DaySerializer()
    jeudi = DaySerializer()
    vendredi = DaySerializer()
    samedi = DaySerializer()
    nb_semaine_ouverte_rdv = serializers.IntegerField()

class CancelRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)

    def save(self, **kwargs):
        assert self.instance is not None, "An instance must be provided"
        annulation_rdv(rdv=self.instance, raison=self.validated_data.get("raison"))