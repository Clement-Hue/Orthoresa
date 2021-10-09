from rest_framework import mixins, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from Ortho_panel.modules.patient.serializers import PatientSerializer, RegistrationPatientSerializer
from Ortho_panel.modules.patient.services import active_patient
from Website.permissions import IsOrtho
from users.models import User


class PatientViewSet(GenericViewSet, mixins.ListModelMixin, mixins.UpdateModelMixin,
                     mixins.CreateModelMixin, mixins.DestroyModelMixin):
    permission_classes = [IsOrtho]

    def get_serializer_class(self):
        if self.action == "registration":
            return RegistrationPatientSerializer
        return PatientSerializer

    def get_queryset(self):
        return User.objects.select_related("Patient")\
            .filter(Patient__ortho=self.request.user).order_by(
            'Patient__pseudo')

    @action(detail=False, methods=["get"])
    def active(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset().filter(is_active=True))
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def activation(self, request, *args, **kwargs):
        patient = self.get_object()
        active_patient(ortho=self.request.user, patient=patient)
        return Response(status=status.HTTP_204_NO_CONTENT)

    @action(detail=False, methods=["post"], permission_classes=[permissions.AllowAny])
    def registration(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(data=serializer.data, status=status.HTTP_201_CREATED)
