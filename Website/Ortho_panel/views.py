from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from .models import Absence
from .serializers import  AbsenceSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence
from .serializers import Rendez_vousSerializer 

# Create your views here.


class AbsenceView(viewsets.ModelViewSet):
    """
    Permet l'affichage, la modification et la création d'absence
    dans l'agenda de l'orthophoniste connecté
    """
    serializer_class = AbsenceSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    
    def get_queryset(self):
        queryset = Absence.objects.filter(ortho=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)

    def get_serializer_context(self):
        """
        Envoie l'utilisateur en cours au sérialiser
        """
        return {'ortho':self.request.user}

class Rendez_vousView(viewsets.ModelViewSet):
    """
    Permet l'affichage, la modification et la création de rendez-vous
    dans l'agenda de l'orthophoniste connecté
    """
    serializer_class = Rendez_vousSerializer
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related('patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def get_serializer_context(self):
        """
        Envoie l'utilisateur en cours au sérialiser
        """
        return {'ortho':self.request.user}


