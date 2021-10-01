from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet
from rest_framework import mixins, status

from Website.permissions import IsOrtho
from .filters import AbsFilter
from .models import Absence
from .serializers import AbsSerializer, RenewAbsSerializer
from .services import renew_abs


class AbsenceViewSet(GenericViewSet, mixins.ListModelMixin, mixins.CreateModelMixin,
                     mixins.UpdateModelMixin, mixins.DestroyModelMixin):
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

    @action(detail=True, methods=['post'])
    def renew(self, request, *args, **kwargs):
        abs = self.get_object()
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = renew_abs(abs=abs, ortho=request.user, **serializer.validated_data)
        return Response(status=status.HTTP_201_CREATED, data=data)
