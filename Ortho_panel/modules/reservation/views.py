from rest_framework import mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.reservation.serializers import ReservationSerializer, DaysAvailalbeSerializer, CancelRdvSerializer
from Ortho_panel.shared.filters import EventFilter
from Website.permissions import IsPatient
from .serializers import DaysAvailalbeSerializer
from .service import prise_de_rdv, annulation_rdv
from ..parametre.models import ParametreOrtho


class ReservationViewSet(GenericViewSet, mixins.ListModelMixin, mixins.CreateModelMixin, ):
    permission_classes = [IsPatient]
    filterset_class = EventFilter

    def get_serializer_class(self):
        if self.action == 'destroy':
            return CancelRdvSerializer
        return ReservationSerializer

    def get_queryset(self):
        patient = getattr(self.request, 'user', None)
        return RendezVous.objects.filter(patient=patient).order_by(
            "debut")

    @action(detail=False ,methods=['get'])
    def days_available(self, request, *args, **kwargs):
        queryset = ParametreOrtho.objects.select_related(
            "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi").get(ortho__patients__patient=request.user)
        serializer = DaysAvailalbeSerializer(queryset)
        return Response(serializer.data)

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = CancelRdvSerializer(instance, data=request.data)
        serializer.is_valid(raise_exception=True)
        annulation_rdv(rdv=instance, raison=serializer.validated_data.get("raison"))
        return Response(status=status.HTTP_204_NO_CONTENT)

    def perform_create(self, serializer):
        validated_data = serializer.validated_data
        serializer.instance = prise_de_rdv(patient=self.request.user, debut=validated_data.get("debut"))
