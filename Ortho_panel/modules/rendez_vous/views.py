from rest_framework import mixins, status
from rest_framework.viewsets import GenericViewSet
from rest_framework.response import Response

from .filters import RdvFilter
from Ortho_panel.modules.rendez_vous.models import RendezVous
from .serializers import RdvSerializer, \
    UpdateRdvSerializer, DeleteRdvSerializer, RenewRdvSerializer
from Website.permissions import IsOrtho
from ...shared.mixins import RenewModelMixin


class RdvViewSet(GenericViewSet, mixins.CreateModelMixin, mixins.UpdateModelMixin,
                 mixins.ListModelMixin, RenewModelMixin):
    serializer_class = RdvSerializer
    permission_classes = [IsOrtho]
    filterset_class = RdvFilter

    def get_queryset(self):
        ortho = getattr(self.request, 'user', None)
        return RendezVous.objects.select_related("patient__Patient") \
            .filter(patient__Patient__ortho=ortho)

    def get_serializer_class(self):
        if self.action == 'update':
            return UpdateRdvSerializer
        if self.action == 'destroy':
            return DeleteRdvSerializer
        if self.action == "renew":
            return RenewRdvSerializer
        return super().get_serializer_class()

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(status=status.HTTP_204_NO_CONTENT)
