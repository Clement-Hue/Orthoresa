from rest_framework import serializers

from Ortho_panel.models import HoraireJour


class HoraireSerializer(serializers.ModelSerializer):
    class Meta:
        model = HoraireJour
        fields = "__all__"


class InputParametreSerializer(serializers.Serializer):
    nb_semaine_ouverte_rdv = serializers.IntegerField(min_value=0, max_value=8)
    lundi = HoraireSerializer()
    mardi = HoraireSerializer()
    mercredi = HoraireSerializer()
    jeudi = HoraireSerializer()
    vendredi = HoraireSerializer()
    samedi = HoraireSerializer()
