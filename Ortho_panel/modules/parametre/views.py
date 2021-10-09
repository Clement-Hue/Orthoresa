from rest_framework import mixins
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.parametre.models import ParametreOrtho
from Ortho_panel.modules.parametre.serializers import ParametreSerializer
from Ortho_panel.shared.mixins import UserLookupUpMixin
from Website.permissions import IsOrtho, IsOwner


class ParametreViewSet(UserLookupUpMixin,
                       GenericViewSet,
                       mixins.RetrieveModelMixin,
                       mixins.UpdateModelMixin):
    permission_classes = [IsOrtho, IsOwner]
    serializer_class = ParametreSerializer
    queryset = ParametreOrtho.objects.select_related("lundi", "mardi", "mercredi",
                                          "jeudi", "vendredi", "samedi")