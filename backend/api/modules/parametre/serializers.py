from rest_framework import serializers


class HoraireSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    jour_on_off = serializers.BooleanField()
    debut_jour = serializers.TimeField()
    fin_jour = serializers.TimeField()
    debut_pause_midi = serializers.TimeField()
    fin_pause_midi = serializers.TimeField()


class ParametreSerializer(serializers.Serializer):
    nb_semaine_ouverte_rdv = serializers.IntegerField()
    lundi = HoraireSerializer()
    mardi = HoraireSerializer()
    mercredi = HoraireSerializer()
    jeudi = HoraireSerializer()
    vendredi = HoraireSerializer()
    samedi = HoraireSerializer()
