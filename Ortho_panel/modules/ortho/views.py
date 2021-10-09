from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.ortho.serializers import OrthoSerializer
from Ortho_panel.shared.mixins import RegistrationMixin
from rest_framework import permissions, mixins

from users.models import User


class OrthoViewSet(GenericViewSet, mixins.ListModelMixin,
                   RegistrationMixin):
    """
    Liste des orthophoniste disponible que le patient doit selectionner lors
    de l'inscription
    """
    serializer_class = OrthoSerializer
    permission_classes = [permissions.AllowAny]
    queryset = User.objects.filter(is_ortho=True, is_active=True)
