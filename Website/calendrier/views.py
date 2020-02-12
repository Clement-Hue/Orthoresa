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
    seconds_to_datetime, timedelta_to_minutes, time_to_string,
    time_to_datetime)
from django.core.exceptions import ObjectDoesNotExist
from datetime import datetime, timedelta
from pytz import timezone
from .services import check_overlap_event 
from .querysets import liste_events
from operator import attrgetter
from itertools import chain


class HoraireDisponibleView(ApiErrorsMixin,APIView):
    class OutputSerializer(serializers.Serializer):
        heure = serializers.ListField(
            child = serializers.DateTimeField()
        )


    def get(self,request,annee,mois,jour):
        liste_heure = list()
        # Renvoie une erreur si l'user n'a pas d'ortho ou si l'ortho n'a pas d'horaire par défault déifnis
        try:
            ortho = self.request.user.Patient.ortho
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        try:
            ortho_horaire = ortho.horaire
        except ObjectDoesNotExist:
            return Response(status=status.HTTP_404_NOT_FOUND)
        patient_rdv_duration = timedelta_to_minutes(self.request.user.Patient.rdv_duration)
        # On convertie tout en datetime car c'est plus simple
        debut_jour = time_to_datetime(ortho_horaire.debut_jour,annee,mois,jour)
        fin_jour = time_to_datetime(ortho_horaire.fin_jour,annee,mois,jour)
        debut_pause_midi = time_to_datetime(ortho_horaire.debutPause_midi, annee,mois,jour)
        fin_pause_midi = time_to_datetime(ortho_horaire.finPause_midi,annee,mois,jour)

        liste_RdvAbs = liste_events(ortho=ortho,annee=annee,mois=mois,jour=jour)

        heure = debut_jour
        while heure <= fin_jour - timedelta(minutes= patient_rdv_duration):
            heure = check_overlap_event(liste_event=liste_RdvAbs ,annee=annee,mois=mois,jour=jour,heure=heure,patient_rdv_duration=patient_rdv_duration)
            if debut_pause_midi - timedelta(minutes=patient_rdv_duration) < heure < fin_pause_midi:
                heure = fin_pause_midi
            if heure <= fin_jour - timedelta(minutes= patient_rdv_duration):
                liste_heure.append(time_to_string(heure))
                
            heure = heure + timedelta(minutes=patient_rdv_duration)

        serializer = self.OutputSerializer({"heure":liste_heure})
        return Response(serializer.data)

