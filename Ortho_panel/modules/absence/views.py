from rest_framework.viewsets import GenericViewSet
from rest_framework import mixins

from Website.permissions import IsOrtho
from .filters import AbsFilter
from .models import Absence
from .serializers import AbsSerializer


class AbsenceViewSet(GenericViewSet, mixins.ListModelMixin):
    serializer_class = AbsSerializer
    permission_classes = [IsOrtho]
    filterset_class = AbsFilter

    def get_queryset(self):
        ortho = getattr(self.request, "user", None)
        return Absence.objects.filter(ortho=ortho)

