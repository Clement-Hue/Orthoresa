from rest_framework import status
from rest_framework.response import Response

from api.modules.event.viewsets import EventModelViewSet
from orthoresa.permissions import IsOrtho
from .models import RendezVous
from .serializers import RdvSerializer, \
    UpdateRdvSerializer, DeleteRdvSerializer
from .services import add_rdv, update_rdv, delete_rdv, renew_rdv


class RdvViewSet(EventModelViewSet):
    serializer_class = RdvSerializer
    permission_classes = [IsOrtho]

    def get_queryset(self):
        ortho = getattr(self.request, 'user', None)
        return RendezVous.objects.select_related("patient__details") \
            .filter(patient__details__ortho=ortho)

    def get_serializer_class(self):
        if self.action == 'update':
            return UpdateRdvSerializer
        if self.action == 'destroy':
            return DeleteRdvSerializer
        return super().get_serializer_class()

    def perform_create(self, serializer):
        rdv = add_rdv(**serializer.validated_data)
        serializer.instance = rdv

    def perform_update(self, serializer):
        instance = serializer.instance
        validated_data = serializer.validated_data
        update_rdv(rdv=instance,
                   debut=validated_data.get("debut", instance.debut),
                   fin=validated_data.get("fin", instance.fin),
                   confirme=validated_data.get("confirme", instance.confirme),
                   commentaire=validated_data.get("commentaire",
                                                  instance.commentaire),
                   raison=validated_data.get("raison", ""))

    def perform_renew(self, serializer):
        rdv_list = renew_rdv(event=serializer.instance,
                             times=serializer.validated_data.get("nb_renew"))
        return RdvSerializer(rdv_list, many=True).data

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        delete_rdv(rdv=instance, ortho=request.user,
                   **serializer.validated_data)
        return Response(status=status.HTTP_204_NO_CONTENT)
