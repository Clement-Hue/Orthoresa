from rest_framework import mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.patient.serializers import PatientSerializer
from Ortho_panel.modules.patient.services import active_patient
from users.models import Patient


class PatientViewSet(GenericViewSet, mixins.ListModelMixin):
    serializer_class = PatientSerializer


    def get_queryset(self):
        return Patient.objects.filter(ortho=self.request.user).order_by('pseudo')


    @action(detail=False, methods=["get"])
    def active(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset().filter(patient__is_active=True))
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def activation(self, request, *args, **kwargs):
        pat_details = self.get_object()
        active_patient(ortho=self.request.user, patient=pat_details.patient)
        return Response(status=status.HTTP_204_NO_CONTENT)
