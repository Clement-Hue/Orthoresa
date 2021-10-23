from rest_framework import serializers

from Ortho_panel.modules.event.rendez_vous.models import RendezVous


class HoraireSerializer(serializers.Serializer):
    hours = serializers.ListField(child=serializers.TimeField())

class ReservationSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField(read_only=True)
    pris_par = serializers.CharField(default=RendezVous.Role.PATIENT)
    confirme = serializers.BooleanField(default=False)


class DaysAvailalbeSerializer(serializers.Serializer):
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