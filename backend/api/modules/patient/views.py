from rest_framework import mixins, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.viewsets import GenericViewSet

from api.core.mixins import RegistrationMixin
from api.modules.patient.serializers import PatientSerializer, \
    RegistrationPatientSerializer
from api.modules.patient.services import activate_patient, register_patient, \
    add_patient, update_patient
from orthoresa.permissions import IsOrtho
from .models import Patient


class PatientViewSet(GenericViewSet, mixins.ListModelMixin,
                     mixins.UpdateModelMixin,
                     mixins.CreateModelMixin, mixins.DestroyModelMixin,
                     RegistrationMixin):
    permission_classes = [IsOrtho]

    def get_serializer_class(self):
        if self.action == "registration":
            return RegistrationPatientSerializer
        return PatientSerializer

    def get_queryset(self):
        return Patient.objects.select_related("details") \
            .filter(details__ortho=self.request.user).order_by(
            'details__pseudo')

    @action(detail=False, methods=["get"])
    def active(self, request, *args, **kwargs):
        queryset = self.filter_queryset(
            self.get_queryset().filter(is_active=True).order_by("nom"))
        serializer = self.get_serializer(queryset, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def activation(self, request, *args, **kwargs):
        patient = self.get_object()
        activate_patient(ortho=self.request.user, patient=patient)
        return Response(status=status.HTTP_204_NO_CONTENT)

    def perform_registration(self, serializer):
        patient = register_patient(**serializer.validated_data)
        serializer.instance = patient

    def perform_create(self, serializer):
        validated_data = serializer.validated_data
        patient = add_patient(ortho=self.request.user,
                              prenom=validated_data.get("prenom"),
                              nom=validated_data.get("nom"),
                              email=validated_data.get("email"),
                              numero_tel=validated_data.get("numero_tel"),
                              details=validated_data.get("details"))
        serializer.instance = patient

    def perform_update(self, serializer):
        validated_data = serializer.validated_data
        instance = serializer.instance
        update_patient(patient=instance,
                       prenom=validated_data.get('prenom', instance.prenom),
                       nom=validated_data.get("nom", instance.nom),
                       email=validated_data.get("email", instance.email),
                       numero_tel=validated_data.get("numero_tel",
                                                     instance.numero_tel),
                       details=validated_data.get("details", instance.details)
                       )
