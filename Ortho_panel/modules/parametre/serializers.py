from django.db import transaction
from rest_framework.exceptions import ValidationError

from .models import HoraireJour, ParametreOrtho
from Website.utils import DynamicFieldsModelSerializer


class HoraireSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = HoraireJour
        fields = "__all__"


class ParametreSerializer(DynamicFieldsModelSerializer):
    lundi = HoraireSerializer()
    mardi = HoraireSerializer()
    mercredi = HoraireSerializer()
    jeudi = HoraireSerializer()
    vendredi = HoraireSerializer()
    samedi = HoraireSerializer()

    class Meta:
        model = ParametreOrtho
        fields = ['nb_semaine_ouverte_rdv', "lundi", "mardi", "mercredi", "jeudi",
                  'vendredi', 'samedi']

    @transaction.atomic()
    def update(self, instance, validated_data):
        instance.nb_semaine_ouverte_rdv = validated_data.get("nb_semaine_ouverte_rdv",
                                                             instance.nb_semaine_ouverte_rdv)
        jours = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
        for jour in jours:
            jour_instance = getattr(instance, jour)
            data = validated_data.get(jour, jour_instance)
            for key, value in data.items():
                setattr(jour_instance, key, value)
            try:
                jour_instance.clean()
                jour_instance.save()
            except ValidationError as e:
                raise ValidationError({jour: e})
        instance.save()
        return instance
