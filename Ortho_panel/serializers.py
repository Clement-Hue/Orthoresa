from rest_framework import serializers
from Website.utils import inline_serializer


class InputParametreSerializer(serializers.Serializer):
    nb_semaineOuverte_rdv = serializers.IntegerField(min_value=0,max_value=8)
    lundi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })
    mardi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })
    mercredi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })
    jeudi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })
    vendredi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })
    samedi = inline_serializer(many= False, fields={
        "debut_jour" : serializers.TimeField(),
        "fin_jour" : serializers.TimeField(),
        "debutPause_midi" : serializers.TimeField(),
        "finPause_midi" : serializers.TimeField(),
        "jourOnOff" : serializers.BooleanField(),
    })