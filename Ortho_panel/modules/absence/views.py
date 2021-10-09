from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet
from rest_framework import mixins, status

from Website.permissions import IsOrtho
from .filters import AbsFilter
from .models import Absence
from .serializers import AbsSerializer, RenewAbsSerializer
from ...shared.mixins import RenewModelMixin


class AbsenceViewSet(GenericViewSet, mixins.ListModelMixin, mixins.CreateModelMixin,
                     mixins.UpdateModelMixin, mixins.DestroyModelMixin, RenewModelMixin):
    serializer_class = AbsSerializer
    permission_classes = [IsOrtho]
    filterset_class = AbsFilter

    def get_queryset(self):
        ortho = getattr(self.request, "user", None)
        return Absence.objects.filter(ortho=ortho)

    def get_serializer_class(self):
        if self.action == 'renew':
            return RenewAbsSerializer
        return super().get_serializer_class()
