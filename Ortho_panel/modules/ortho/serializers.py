from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from users.models import User
from Ortho_panel.modules.user.serializers import UserSerializer


class OrthoSerializer(UserSerializer):
    class Meta:
        model = User
        fields = ['nom', 'prenom', 'email', 'password', "numero_tel", "id"]
        extra_kwargs = {
            'password': {'write_only': True},
        }

    def create(self, validated_data):
        ortho = User.objects.create_ortho(email=self.validated_data.get("email"),
                                                  password=self.validated_data.get("password"),
                                                  numero_tel=self.validated_data.get("numero_tel"),
                                                  nom=self.validated_data.get("nom"),
                                                  prenom=self.validated_data.get("prenom"),
                                                  is_active=False)

        return ortho

