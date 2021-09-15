from rest_framework import serializers

from Ortho_panel.models import HoraireJour, ParametreOrtho


class HoraireSerializer(serializers.ModelSerializer):
    class Meta:
        model = HoraireJour
        fields = "__all__"

    def validate(self, data):
        if not data['debut_jour'] <= data['debut_pause_midi'] <= data['fin_pause_midi'] <= data['fin_jour']:
            raise serializers.ValidationError('Heures incorrectes')
        return data


class InputParametreSerializer(serializers.ModelSerializer):
    lundi = HoraireSerializer()
    mardi = HoraireSerializer()
    mercredi = HoraireSerializer()
    jeudi = HoraireSerializer()
    vendredi = HoraireSerializer()
    samedi = HoraireSerializer()

    class Meta:
        model = ParametreOrtho
        fields = ["nb_semaine_ouverte_rdv", "lundi", "mardi", "mercredi","jeudi",
                  "vendredi", "samedi"]
