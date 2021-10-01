from rest_framework import serializers

from Ortho_panel.modules.absence.models import Absence
from Ortho_panel.shared.validators import OverlappingValidator, \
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


class RenewAbsSerializer(serializers.Serializer):
    nb_renew = serializers.IntegerField(min_value=1, max_value=12)
