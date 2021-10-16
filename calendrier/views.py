from django.core.exceptions import ObjectDoesNotExist
from rest_framework import permissions
from rest_framework.exceptions import NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from Website.mixins import ApiErrorsMixin
from .querysets import get_paramOrtho
from .services import (
    liste_horaire, annulation_rendezVous)


class HoraireDisponibleView(ApiErrorsMixin, APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, annee, mois, jour):
        try:
            ortho = self.request.user.Patient.ortho
        except ObjectDoesNotExist:
            raise NotFound
        param = get_paramOrtho(ortho=ortho, jour=jour, mois=mois, annee=annee)
        if param is None:  # à revoir en cas d'erreur
            raise NotFound
        patient_rdv_duration = request.user.Patient.rdv_duration
        liste_heure = liste_horaire(ortho=ortho, param=param, rdv_duration=patient_rdv_duration,
                                    annee=annee, mois=mois, jour=jour)
        return Response(data=liste_heure)
