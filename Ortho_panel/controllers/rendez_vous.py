from django.shortcuts import get_object_or_404
from rest_framework import serializers
from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from Ortho_panel.models.querysets import (get_rdv)
from Ortho_panel.models.rendez_vous import Rendez_vous
from Ortho_panel.services.rdv_service import create_rdv, update_rdv, supprime_rdv, renew_rdv
from Website.permissions import IsOrthoPermission
from Website.utils import inline_serializer
from users.models.user import User


class RendezVousListeView(IsOrthoPermission, APIView):
    class OutputSerializer(serializers.Serializer):
        def to_representation(self, value):
            return {
                "id": value.id, "debut": value.debut, "fin": value.fin, "confirme": value.confirme,
                "commentaire": value.commentaire, "prisPar": value.pris_par,
                "pseudo": value.patient.Patient.pseudo, "patientId": value.patient_id
            }

    serializer_class = OutputSerializer

    def get(self, request, dateDebut, dateFin):
        queryset = get_rdv(
            ortho=self.request.user, dateDebut=dateDebut, dateFin=dateFin)
        serializer = self.OutputSerializer(queryset, many=True)
        return Response(serializer.data)


class RendezVousDetailView(IsOrthoPermission, ListAPIView):
    """
    Non utilisé
    """

    class OutputSerializer(serializers.ModelSerializer):
        patient = inline_serializer(many=False, fields={
            "nom": serializers.CharField(),
            "prenom": serializers.CharField(),
        })

        class Meta:
            model = Rendez_vous
            fields = ['id', 'debut', 'fin',
                      'commentaire', "confirme", 'patient']

    serializer_class = OutputSerializer

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related(
            'patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def get(self, request, rdv_id):
        rendez_vous = get_object_or_404(self.get_queryset(), pk=rdv_id)
        serializer = self.OutputSerializer(rendez_vous)
        return Response(serializer.data)


class RendezVousCreateView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        patient = serializers.PrimaryKeyRelatedField(queryset=User.objects.all(),
                                                     error_messages={
                                                         "required": "Veuillez choisir un patient"
                                                     })
        commentaire = serializers.CharField(allow_blank=True)
        confirme = serializers.BooleanField()

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = create_rdv(ortho=self.request.user, pris_par=Rendez_vous.Role.ORTHO,
                                 **serializer.validated_data)
        data = {
            "id": rendez_vous.id,
            "debut": rendez_vous.debut,
            "fin": rendez_vous.fin,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "prisPar": rendez_vous.pris_par,
            "patientId": rendez_vous.patient_id
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class RendezVousUpdateView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        commentaire = serializers.CharField(allow_blank=True)
        # raison d'un changement d'horaire
        raison = serializers.CharField(allow_blank=True)
        confirme = serializers.BooleanField()

    def put(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous.objects.select_related("patient"), pk=rdv_id,
                                        patient__Patient__ortho=self.request.user)
        rendez_vous = update_rdv(
            ortho=self.request.user, rendez_vous=rendez_vous, **serializer.validated_data)
        data = {
            "id": rendez_vous.id,
            "debut": rendez_vous.debut,
            "fin": rendez_vous.fin,
            "confirme": rendez_vous.confirme,
            "commentaire": rendez_vous.commentaire,
            "pseudo": rendez_vous.patient.Patient.pseudo,
            "prisPar": rendez_vous.pris_par,
            "patientId": rendez_vous.patient_id
        }
        return Response(data=data, status=status.HTTP_200_OK)


class RendezVousSupprimeView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        raison = serializers.CharField(required=False, allow_blank=True)

    def delete(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        supprime_rdv(rdv_id=rdv_id, ortho=request.user,
                     **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)


class RendezVousRenewView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nbRenew = serializers.IntegerField(min_value=1, max_value=12)

    def post(self, request, rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous, pk=rdv_id)
        listRdv = renew_rdv(
            ortho=request.user, rendez_vous=rendez_vous, **serializer.validated_data)
        data = []
        for rdv in listRdv:
            data.append({
                "id": rdv.id,
                "debut": rdv.debut,
                "fin": rdv.fin,
                "confirme": rdv.confirme,
                "commentaire": rdv.commentaire,
                "pseudo": rdv.patient.Patient.pseudo,
                "prisPar": rdv.pris_par,
                "patientId": rdv.patient_id
            })
        return Response(data=data, status=status.HTTP_200_OK)
