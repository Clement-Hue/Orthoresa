from django.core.exceptions import ObjectDoesNotExist
from django.shortcuts import get_object_or_404
from rest_framework import serializers, status
from rest_framework.exceptions import NotFound
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from Ortho_panel.models import HoraireJour, ParametreOrtho
from Ortho_panel.serializers import InputParametreSerializer
from Ortho_panel.services.parametre_service import update_parametre
from Website.permissions import IsOrthoPermission


class ParametreListView(IsOrthoPermission, ListAPIView):
    class OutputSerializer(serializers.ModelSerializer):
        class HoraireJourSerializer(serializers.ModelSerializer):
            class Meta:
                model = HoraireJour
                fields = ["id", 'jourOnOff', 'debut_jour',
                          'fin_jour', "debutPause_midi", "finPause_midi"]

        lundi = HoraireJourSerializer()
        mardi = HoraireJourSerializer()
        mercredi = HoraireJourSerializer()
        jeudi = HoraireJourSerializer()
        vendredi = HoraireJourSerializer()
        samedi = HoraireJourSerializer()

        class Meta:
            model = ParametreOrtho
            fields = ["nb_semaineOuverte_rdv",
                      "lundi", "mardi", "mercredi", "jeudi", "vendredi",
                      "samedi"]

    serializer_class = OutputSerializer

    def list(self, request, *args, **kwargs):
        try:
            queryset = ParametreOrtho.objects.select_related("lundi", "mardi",
                                                             "mercredi",
                                                             "jeudi",
                                                             "vendredi",
                                                             "samedi").get(
                ortho=self.request.user)
        except ObjectDoesNotExist:
            raise NotFound

        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)


class ParametreUpdateView(IsOrthoPermission, APIView):

    def put(self, request):
        serializer = InputParametreSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        parametre = get_object_or_404(
            ParametreOrtho.objects.select_related("lundi").select_related(
                "mardi").
                select_related("mercredi").select_related(
                "jeudi").select_related("vendredi").
                select_related("samedi"), ortho=self.request.user)
        update_parametre(parametre=parametre, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)
