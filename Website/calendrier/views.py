from django.shortcuts import  get_object_or_404
from django.shortcuts import render
from rest_framework import generics,permissions,status
from Website.permissions import IsOrthoPermission
from rest_framework.views import APIView
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from Ortho_panel.models import DefaultHoraire, Absence, Rendez_vous
from .utils import total_secondes 
from datetime import datetime



class HoraireDisponibleView(ApiErrorsMixin,APIView):
    class OutputSerializer(serializers.Serializer):
        heure = serializers.ListField(
            child = serializers.DateTimeField()
        )


    def get(self,request):
        liste_heure = list()
        ortho = self.request.user.Patient.ortho
        if ortho is None:
            return Response(status=status.HTTP_404_NOT_FOUND)
        debut_jour = ortho.horaire.debut_jour
        fin_jour = ortho.horaire.fin_jour
        debut_pause_midi = ortho.horaire.debutPause_midi
        fin_pause_midi = ortho.horaire.finPause_midi
        for heure in range(total_secondes(debut_jour),total_secondes(fin_jour),30*60):
            if not debut_pause_midi <=  datetime.fromtimestamp(heure).time() < fin_pause_midi: # convert heure to datetime.time
                liste_heure.append(datetime.fromtimestamp(heure).strftime("%H:%M:%S"))

        serializer = self.OutputSerializer({"heure":liste_heure})
        return Response(serializer.data)

