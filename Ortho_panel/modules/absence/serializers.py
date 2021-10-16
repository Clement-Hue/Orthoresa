from datetime import timedelta

from rest_framework import serializers

from Ortho_panel.modules.absence.services import add_abs, update_abs
from Ortho_panel.shared.serializers import RenewSerializer
from users.models import User


class AbsSerializer(serializers.Serializer):
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    debut = serializers.DateTimeField()
    fin = serializers.DateTimeField()
    raison = serializers.CharField(allow_blank=True)
    id = serializers.IntegerField(read_only=True)

    def create(self, validated_data):
        return add_abs(**validated_data)

    def update(self, instance, validated_data):
        update_abs(instance, debut=validated_data.get("debut", instance.debut),
                   fin=validated_data.get("fin", instance.fin),
                   raison= validated_data.get("raison", instance.raison))
        return instance

class RenewAbsSerializer(RenewSerializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)

    def get_serializer(self, instance, week=0):
        return AbsSerializer(data={
            "debut": instance.debut + timedelta(weeks=week + 1),
            "fin": instance.fin + timedelta(weeks=week + 1),
            "raison": instance.raison, "ortho": self.validated_data.get("ortho").id,
        })

