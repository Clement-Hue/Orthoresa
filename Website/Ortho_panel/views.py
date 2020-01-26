from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import  AbsenceSerializer,Rendez_vousSerializer,DefaultHoraireSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence, DefaultHoraire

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


class DefaultHoraireView(viewsets.GenericViewSet):
    """
    GET: affiche les horaires de l'ortho connecté
    POST: Créer de nouveau horaire pour l'ortho connecté
    """
    serializer_class = DefaultHoraireSerializer 
    permission_classes = [permissions.IsAuthenticated & IsOrtho]

    def get_queryset(self):
        queryset = DefaultHoraire.objects.all()
        return queryset

    def create(self, request, *args, **kwargs):
        serializer = DefaultHoraireSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def retrieve(self, request, *args,**kwargs):
        instance = self.get_object() 
        serializer = DefaultHoraireSerializer(instance=instance)
        return Response(serializer.data)

    def partial_update(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = DefaultHoraireSerializer(
            instance=instance,
            data=request.data,
            partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


