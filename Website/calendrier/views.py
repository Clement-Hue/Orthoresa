from django.shortcuts import  get_object_or_404, render
from rest_framework import generics,permissions,status
from rest_framework.views import APIView
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from django.core.exceptions import ObjectDoesNotExist
from .services import liste_horaire 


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

