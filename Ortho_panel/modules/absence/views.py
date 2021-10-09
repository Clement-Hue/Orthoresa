from Website.permissions import IsOrtho
from .models import Absence
from .serializers import AbsSerializer, RenewAbsSerializer
from ...shared.viewsets import EventModelViewSet


class AbsenceViewSet(EventModelViewSet):
    serializer_class = AbsSerializer
    permission_classes = [IsOrtho]

    def get_queryset(self):
        ortho = getattr(self.request, "user", None)
        return Absence.objects.filter(ortho=ortho)

    def get_serializer_class(self):
        if self.action == 'renew':
            return RenewAbsSerializer
        return super().get_serializer_class()
