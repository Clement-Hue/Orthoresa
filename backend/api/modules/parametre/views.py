from rest_framework import mixins
from rest_framework.viewsets import GenericViewSet

from api.core.mixins import UserLookupUpMixin
from api.modules.parametre.models import ParametreOrtho
from api.modules.parametre.serializers import ParametreSerializer
from api.modules.parametre.services import update_parametre
from orthoresa.permissions import IsOrtho, IsOwner


class ParametreViewSet(UserLookupUpMixin,
                       GenericViewSet,
                       mixins.RetrieveModelMixin,
                       mixins.UpdateModelMixin):
    permission_classes = [IsOrtho, IsOwner]
    serializer_class = ParametreSerializer
    queryset = ParametreOrtho.objects.select_related()

    def perform_update(self, serializer):
        instance = serializer.instance
        validated_data = serializer.validated_data
        update_parametre(param=instance,
                         nb_smaine_ouverte_rdv=validated_data.pop(
                             "nb_semaine_ouverte_rdv",
                             instance.nb_semaine_ouverte_rdv),
                         jours=validated_data)
