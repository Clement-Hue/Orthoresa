from rest_framework.exceptions import ValidationError

from Website.utils import DynamicFieldsModelSerializer
from users.models import User


class UserSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = User
        fields = "__all__"

    def validate_numero_tel(self, value):
        if value and not value.isdigit():
            raise ValidationError('le numéro de téléphone est incorrect')
        return value