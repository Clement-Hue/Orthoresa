from django.contrib.auth.password_validation import validate_password
from rest_framework.exceptions import ValidationError

from Website.utils import DynamicFieldsModelSerializer
from users.models import User


class UserSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = User
        fields = ['nom', 'prenom', 'email', 'numero_tel', 'is_ortho']

    def validate_password(self, value):
        validate_password(value)
        return value

    def validate_numero_tel(self, value):
        if value and not value.isdigit():
            raise ValidationError('le numéro de téléphone est incorrect')
        return value