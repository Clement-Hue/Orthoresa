from django.shortcuts import  get_object_or_404, render
from rest_framework import generics,permissions,status
from rest_framework.views import APIView
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from django.core.exceptions import ObjectDoesNotExist
from .services import liste_horaire, prise_de_rendez_vous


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
            ortho_horaire = ortho.horaire
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        patient_rdv_duration = self.request.user.Patient.rdv_duration
        liste_heure = liste_horaire(ortho=ortho,ortho_horaire=ortho_horaire,rdv_duration=patient_rdv_duration,
            annee=annee,mois=mois,jour=jour)
        serializer = self.OutputSerializer({"heure":liste_heure})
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
        data = {"id":rendez_vous.id}
        return Response(data=data,status=status.HTTP_201_CREATED)

        

    