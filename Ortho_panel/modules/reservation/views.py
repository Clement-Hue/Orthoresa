from rest_framework import mixins, status
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.rendez_vous.models import RendezVous
from Ortho_panel.modules.reservation.serializers import ReservationSerializer
from Ortho_panel.shared.filters import EventFilter
from Website.permissions import IsPatient


class ReservationViewSet(GenericViewSet, mixins.ListModelMixin, mixins.CreateModelMixin ):
    permission_classes = [IsPatient]
    serializer_class = ReservationSerializer
    filterset_class = EventFilter

    def get_queryset(self):
        patient = getattr(self.request, 'user', None)
        return RendezVous.objects.filter(patient=patient).order_by(
            "debut")

