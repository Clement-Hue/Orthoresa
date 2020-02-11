from django.shortcuts import  get_object_or_404
from django.shortcuts import render
from rest_framework import generics,permissions,status
from Website.permissions import IsOrthoPermission
from rest_framework.views import APIView
from Website.mixins import ApiErrorsMixin
from rest_framework import serializers
from rest_framework.response import Response
from Ortho_panel.models import DefaultHoraire, Absence, Rendez_vous
from django.db.models import Q
from .utils import (time_to_seconds, seconds_to_time,seconds_to_string, date_with_timezone,
    seconds_to_datetime, timedelta_to_minutes)
from datetime import datetime, timedelta
from pytz import timezone
from .services import check_absences
from .querysets import liste_daily_absences



class HoraireDisponibleView(ApiErrorsMixin,APIView):
    class OutputSerializer(serializers.Serializer):
        heure = serializers.ListField(
            child = serializers.DateTimeField()
        )


    def get(self,request,annee,mois,jour):
        liste_heure = list()
        ortho = self.request.user.Patient.ortho
        if ortho is None:
            return Response(status=status.HTTP_404_NOT_FOUND)
        patient_rdv_duration = timedelta_to_minutes(self.request.user.Patient.rdv_duration)
        debut_jour = ortho.horaire.debut_jour
        fin_jour = ortho.horaire.fin_jour
        debut_pause_midi = ortho.horaire.debutPause_midi
        fin_pause_midi = ortho.horaire.finPause_midi

        liste_absence = liste_daily_absences(ortho=ortho,annee=annee,mois=mois,jour=jour)

        for heure in range(time_to_seconds(debut_jour),time_to_seconds(fin_jour),patient_rdv_duration*60):
            if debut_pause_midi <=  seconds_to_time(heure) < fin_pause_midi: # convert heure to datetime.time
                continue
            
            if (check_absences(liste_absence=liste_absence,annee=annee,mois=mois,jour=jour,heure=heure,patient_rdv_duration=patient_rdv_duration)):
                continue

            liste_heure.append(seconds_to_string(heure))

        serializer = self.OutputSerializer({"heure":liste_heure})
        return Response(serializer.data)

