from django.shortcuts import  get_object_or_404, render
from rest_framework import generics,permissions,status
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from django.core.exceptions import ObjectDoesNotExist
from Ortho_panel.models import Rendez_vous, ParametreOrtho
from .querysets import get_patient_rdv, get_horaireJour
from .services import (liste_horaire, prise_de_rendez_vous, annulation_rendezVous)


class HoraireDisponibleView(ApiErrorsMixin,APIView):
    permission_classes  = [permissions.IsAuthenticated]
    class OutputSerializer(serializers.Serializer):
        heure = serializers.ListField(
            child = serializers.DateTimeField()
        )


    def get(self,request,annee,mois,jour):
        # Renvoie une erreur si l'user n'a pas d'ortho ou si l'ortho n'a pas d'horaire par défault déifnis
        try:
            ortho = self.request.user.Patient.ortho
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        try:
            ortho_horaire = get_horaireJour(ortho=ortho,jour=jour,mois=mois,annee=annee)
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        patient_rdv_duration = self.request.user.Patient.rdv_duration
        liste_heure = liste_horaire(ortho=ortho,ortho_horaire=ortho_horaire,rdv_duration=patient_rdv_duration,
            annee=annee,mois=mois,jour=jour)
        serializer = self.OutputSerializer({"heure":liste_heure})
        return Response(serializer.data)


class CalendrierJourOuvertView(ApiErrorsMixin,ListAPIView):
    permission_classes  = [permissions.IsAuthenticated]
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = ParametreOrtho 
            fields = ['nb_semaineOuverte_rdv',"lundi","mardi","mercredi","jeudi","vendredi","samedi"]

    serializer_class = OutputSerializer

    def list(self, request, *args, **kwargs):
        queryset = get_object_or_404(ParametreOrtho,ortho=request.user.Patient.ortho)
        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)


class PriseDeRendezVousView(ApiErrorsMixin,APIView):
    permission_classes  = [permissions.IsAuthenticated]
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()

    def post(self,request):
        try:
            ortho = self.request.user.Patient.ortho
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient_rdv_duration = self.request.user.Patient.rdv_duration
        rendez_vous = prise_de_rendez_vous(ortho=ortho,patient=self.request.user,
            rdv_duration=patient_rdv_duration,debut=serializer.validated_data['debut'])
        data = {"id":rendez_vous.id,"debut":rendez_vous.debut,"confirme":rendez_vous.confirme}
        return Response(data=data,status=status.HTTP_201_CREATED)

        
class Rendez_vousPatientListView(ApiErrorsMixin,ListAPIView):
    permission_classes  = [permissions.IsAuthenticated]
    class OutputSerializer(serializers.ModelSerializer):
        class Meta:
            model = Rendez_vous
            fields = ['id',"debut","confirme"]
    
    serializer_class = OutputSerializer

    def get_queryset(self):
        return get_patient_rdv(patient=self.request.user)   

class Rendez_vousAnnulationView(ApiErrorsMixin,ListAPIView):
    permission_classes  = [permissions.IsAuthenticated]

    def delete(self,request,rdv_id):
        rendez_vous = get_object_or_404(Rendez_vous,pk=rdv_id,patient=self.request.user)
        annulation_rendezVous(rendez_vous=rendez_vous,patient=request.user)
        return Response(status=status.HTTP_200_OK)





