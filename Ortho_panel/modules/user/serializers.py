from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from Website.utils import DynamicFieldsModelSerializer
from users.models import User


class UserSerializer(DynamicFieldsModelSerializer):
    class Meta:
        model = User
        fields = ['nom', 'prenom', 'email', 'numero_tel', 'is_ortho']


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField()
    password = serializers.CharField(validators=[validate_password])

    def validate_old_password(self, value):
        if not self.instance.check_password(value):
            raise ValidationError("Le mot de passe actuel est incorrect")
        return value

    def save(self, **kwargs):
        assert self.instance is not None, "An instance has to be provided"
        self.instance.set_password(self.validated_data.get("password"))
        self.instance.save()
        return self.instance
