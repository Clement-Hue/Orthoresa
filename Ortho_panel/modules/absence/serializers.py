from datetime import timedelta

from rest_framework import serializers

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.shared.serializers import RenewSerializer
from Ortho_panel.shared.validators.date_validators import OverlappingValidator, \
    StartEndDateValidator
from Website.utils import DynamicFieldsModelSerializer
from users.models import User


class AbsSerializer(DynamicFieldsModelSerializer):
    ortho = serializers.PrimaryKeyRelatedField(
        write_only=True,
        queryset=User.objects.all(),
        default=serializers.CurrentUserDefault())

    class Meta:
        model = Absence
        fields = ["debut", "fin", "raison", "id", "ortho"]
        validators = [OverlappingValidator(), StartEndDateValidator()]


class RenewAbsSerializer(RenewSerializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)

    def get_serializer(self, instance, week=0):
        return AbsSerializer(data={
            "debut": instance.debut + timedelta(weeks=week + 1),
            "fin": instance.fin + timedelta(weeks=week + 1),
            "raison": instance.raison, "ortho": self.validated_data.get("ortho").id,
        })

