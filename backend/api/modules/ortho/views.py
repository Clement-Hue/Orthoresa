from rest_framework import permissions, mixins
from rest_framework.viewsets import GenericViewSet

from api.core.mixins import RegistrationMixin
from api.modules.ortho.serializers import OrthoSerializer
from api.modules.ortho.services import register_ortho
from .models import Ortho


class OrthoViewSet(GenericViewSet, mixins.ListModelMixin,
                   RegistrationMixin):
    """
    Liste des orthophoniste disponible que le patient doit selectionner lors
    de l'inscription
    """
    serializer_class = OrthoSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Ortho.objects.filter(is_active=True)

    def perform_registration(self, serializer):
        validated_data = serializer.validated_data
        serializer.instance = register_ortho(email=validated_data.get("email"),
                                             password=validated_data.get(
                                                 "password"),
                                             numero_tel=validated_data.get(
                                                 "numero_tel"),
                                             nom=validated_data.get("nom"),
                                             prenom=validated_data.get(
                                                 "prenom"))
