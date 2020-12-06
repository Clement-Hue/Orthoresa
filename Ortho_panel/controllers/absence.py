from django.shortcuts import get_object_or_404
from rest_framework import serializers, status
from rest_framework.response import Response
from rest_framework.views import APIView

from Ortho_panel.models import Absence
from Ortho_panel.services.absence_service import create_absence, update_absence, \
    supprime_absence, \
    renew_absence
from Website.permissions import IsOrthoPermission


class AbsenceListeView(IsOrthoPermission, APIView):
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id", "debut", "fin", "raison"]

    serializer_class = OutputSerializer

    def get(self, request, date_debut, date_fin):
        queryset = Absence.objects.get_ortho_absence(ortho=self.request.user,
                                                     date_debut=date_debut,
                                                     date_fin=date_fin)
        serializer = self.OutputSerializer(queryset, many=True)
        return Response(serializer.data)


class AbsenceDetailView(IsOrthoPermission, APIView):
    """
    Non utilisé
    """

    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Absence
            fields = ["id", "debut", "fin", "raison"]

    serializer_class = OutputSerializer

    def get_queryset(self):
        return Absence.objects.filter(ortho=self.request.user)

    def get(self, request, abs_id):
        absence = get_object_or_404(self.get_queryset(), pk=abs_id)
        serializer = self.OutputSerializer(absence)
        return Response(serializer.data)


class AbsenceCreateView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    def post(self, request):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = create_absence(
            ortho=self.request.user, **serializer.validated_data)
        data = {
            "id": absence.id,
            "debut": absence.debut,
            "fin": absence.fin,
            "raison": absence.raison
        }
        return Response(data=data, status=status.HTTP_201_CREATED)


class AbsenceUpdateView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()
        fin = serializers.DateTimeField()
        raison = serializers.CharField(allow_blank=True)

    def put(self, request, abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(
            Absence, pk=abs_id, ortho=self.request.user)
        absence = update_absence(
            ortho=self.request.user, absence=absence,
            **serializer.validated_data)
        data = {
            "id": absence.id,
            "debut": absence.debut,
            "fin": absence.fin,
            "raison": absence.raison
        }
        return Response(data=data, status=status.HTTP_200_OK)


class AbsenceSupprimeView(IsOrthoPermission, APIView):

    def delete(self, request, abs_id):
        absence = get_object_or_404(
            Absence, pk=abs_id, ortho=self.request.user)
        supprime_absence(absence=absence)
        return Response(status=status.HTTP_200_OK)


class AbsenceRenewView(IsOrthoPermission, APIView):
    class InputSerializer(serializers.Serializer):
        nbRenew = serializers.IntegerField(min_value=1, max_value=12)

    def post(self, request, abs_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        absence = get_object_or_404(Absence, pk=abs_id)
        listAbs = renew_absence(
            absence=absence, ortho=request.user, **serializer.validated_data)
        data = []
        for abs in listAbs:
            data.append({
                "id": abs.id,
                "debut": abs.debut,
                "fin": abs.fin,
                "raison": abs.raison
            })
        return Response(data=data, status=status.HTTP_200_OK)
