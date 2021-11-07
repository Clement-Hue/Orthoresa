from rest_framework import serializers

from api.modules.user.models import User


class DetailsPatientSerializer(serializers.Serializer):
    rdv_duration = serializers.DurationField(required=False)
    pseudo = serializers.CharField(required=False, allow_blank=True)


class PatientSerializer(serializers.Serializer):
    details = DetailsPatientSerializer(required=False)
    id = serializers.IntegerField(read_only=True)
    is_active = serializers.BooleanField(read_only=True)
    email = serializers.EmailField()
    numero_tel = serializers.CharField(allow_blank=True)
    nom = serializers.CharField()
    prenom = serializers.CharField()

    def to_representation(self, instance):
        rep = super().to_representation(instance)
        flat = rep.pop("details")
        for key in flat:
            rep[key] = flat[key]
        return rep


class RegistrationPatientSerializer(serializers.Serializer):
    nom = serializers.CharField()
    prenom = serializers.CharField()
    numero_tel = serializers.CharField(allow_blank=True)
    password = serializers.CharField(write_only=True)
    email = serializers.CharField()
    ortho = serializers.PrimaryKeyRelatedField(write_only=True,
                                               queryset=User.objects.all())
