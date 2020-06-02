from django.shortcuts import  get_object_or_404, render
from rest_framework import generics,permissions,status
from rest_framework.views import APIView
from rest_framework.generics import ListAPIView
from rest_framework.exceptions import NotFound
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from django.core.exceptions import ObjectDoesNotExist
from Ortho_panel.models import Rendez_vous, ParametreOrtho, HoraireJour
from users.models import User
from .querysets import get_patient_rdv, get_paramOrtho 
from .services import (liste_horaire, prise_de_rendez_vous, annulation_rendezVous)


class HoraireDisponibleView(ApiErrorsMixin,APIView):
    permission_classes  = [permissions.IsAuthenticated]
    class OutputSerializer(serializers.Serializer):
        heure = serializers.ListField(
            child = serializers.DateTimeField()
        )

    def get(self,request,annee,mois,jour):
        try:
            ortho = self.request.user.Patient.ortho
        except ObjectDoesNotExist:
            raise NotFound
        param = get_paramOrtho(ortho=ortho,jour=jour,mois=mois,annee=annee)
        if param is None: # à revoir en cas d'erreur
            raise NotFound
        patient_rdv_duration = request.user.Patient.rdv_duration
        liste_heure = liste_horaire(ortho=ortho,param=param,rdv_duration=patient_rdv_duration,
            annee=annee,mois=mois,jour=jour)
        serializer = self.OutputSerializer({"heure":liste_heure})
        return Response(serializer.data)


class CalendrierJourOuvertView(ApiErrorsMixin,ListAPIView):
    permission_classes  = [permissions.IsAuthenticated]
    class OutputSerializer(serializers.ModelSerializer):
        class HoraireJourSerializer(serializers.ModelSerializer):
            class Meta:
                model = HoraireJour 
                fields = ['jourOnOff']
        lundi = HoraireJourSerializer()
        mardi = HoraireJourSerializer()
        mercredi = HoraireJourSerializer()
        jeudi = HoraireJourSerializer()
        vendredi = HoraireJourSerializer()
        samedi = HoraireJourSerializer()
        class Meta:
            model = ParametreOrtho
            fields = ["nb_semaineOuverte_rdv",
                    "lundi","mardi","mercredi","jeudi","vendredi","samedi"]

    serializer_class = OutputSerializer

    def list(self, request, *args, **kwargs):
        try:
            ortho = User.objects.get(Ortho__patient=self.request.user)
            queryset = ParametreOrtho.objects.select_related("lundi","mardi","mercredi","jeudi","vendredi","samedi").get(ortho=ortho)
        except ObjectDoesNotExist:
            raise NotFound
        serializer = self.get_serializer(queryset, many=False)
        return Response(serializer.data)


class PriseDeRendezVousView(ApiErrorsMixin,APIView):
    permission_classes  = [permissions.IsAuthenticated]
    class InputSerializer(serializers.Serializer):
        debut = serializers.DateTimeField()

    def post(self,request):
        try:
            ortho = request.user.Patient.ortho
        except ObjectDoesNotExist:
            raise NotFound
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        patient_rdv_duration = request.user.Patient.rdv_duration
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
    class InputSerializer(serializers.Serializer):
        raison = serializers.CharField(required=False, allow_blank=True)

    def delete(self,request,rdv_id):
        serializer = self.InputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        rendez_vous = get_object_or_404(Rendez_vous.objects.select_related("patient__Patient__ortho"),pk=rdv_id,patient=self.request.user)
        annulation_rendezVous(rendez_vous=rendez_vous, patient=request.user, **serializer.validated_data)
        return Response(status=status.HTTP_200_OK)





