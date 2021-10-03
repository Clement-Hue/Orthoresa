from django.shortcuts import get_object_or_404
from rest_framework import serializers
from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from Website.mixins import ApiErrorsMixin
from Website.permissions import IsOrthoPermission
from users.models import User, Patient
from .services import (active_patient, update_patient, ajout_patient,
                       supprime_patient)

class PatientListeView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    """
    Affichage des patient et de leur durée de rendez-vous par défault dans le panel ortho
    """

    class OutputSerializer(serializers.ModelSerializer):
        def to_representation(self, value):
            return {
                "id": value.id, "is_active": value.is_active, "rdv_duration": str(value.Patient.rdv_duration),
                "pseudo": value.Patient.pseudo, "email": value.email, "numeroTel": value.numero_tel
            }

    serializer_class = OutputSerializer

    def get_queryset(self):
        return User.objects.select_related("Patient").filter(Patient__ortho=self.request.user).order_by('Patient__pseudo')


class PatientActiveListeView(ApiErrorsMixin, IsOrthoPermission, ListAPIView):
    """
    Liste des patient active pour prendre rendez-vous dans l'agenda
    """

    class OutputSerializer(serializers.ModelSerializer):
        id = serializers.IntegerField(source='patient_id')

        class Meta:
            model = Patient
            fields = ["id", "pseudo"]

    serializer_class = OutputSerializer

    def get_queryset(self):
        return Patient.objects.filter(patient__is_active=True, ortho=self.request.user)


class PatientActivationView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def put(self, request, patient_id):
        patient = get_object_or_404(
            User, id=patient_id, Patient__ortho=self.request.user)
        active_patient(ortho=self.request.user, patient=patient)
        return Response(status=status.HTTP_200_OK)


class PatientCreateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nom = serializers.CharField()
        prenom = serializers.CharField()
        numero_tel = serializers.CharField(required=False, allow_blank=True)
        email = serializers.EmailField()

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = ajout_patient(ortho=request.user, **
                                serializer.validated_data)
        data = {
            "id": patient.id, "is_active": patient.is_active,
            "rdv_duration": str(patient.Patient.rdv_duration), "pseudo": patient.Patient.pseudo
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class PatientSupprimeView(ApiErrorsMixin, IsOrthoPermission, APIView):

    def delete(self, request, patient_id):
        patient = get_object_or_404(
            User, id=patient_id, Patient__ortho=self.request.user)
        supprime_patient(patient=patient)
        return Response(status=status.HTTP_200_OK)


class PatientUpdateView(ApiErrorsMixin, IsOrthoPermission, APIView):
    """
    Permet de changer les infos du patient du model patient
    """

    class InputSerializer(serializers.Serializer):
        rdv_duration = serializers.DurationField(required=False)
        pseudo = serializers.CharField(required=False)

    def put(self, request, patient_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient = get_object_or_404(
            Patient, patient=patient_id, ortho=self.request.user)
        update_patient(patient=patient, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)
