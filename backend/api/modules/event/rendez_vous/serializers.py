from rest_framework import serializers

from api.modules.user.models import User
from .models import RendezVous


class RdvSerializer(serializers.Serializer):
    id = serializers.IntegerField(read_only=True)
    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    commentaire = serializers.CharField(allow_blank=True)
    patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    confirme = serializers.BooleanField()
    pris_par = serializers.CharField(default=RendezVous.Role.ORTHO)
    pseudo = serializers.SerializerMethodField()

    def get_pseudo(self, rdv):
        return rdv.patient.details.pseudo


class UpdateRdvSerializer(RdvSerializer):
    raison = serializers.CharField(allow_blank=True, write_only=True)
    patient = serializers.PrimaryKeyRelatedField(read_only=True)


class DeleteRdvSerializer(serializers.Serializer):
    raison = serializers.CharField(required=False, allow_blank=True)
