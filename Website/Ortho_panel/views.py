from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from .models import Absence
from .serializers import  AbsenceSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous, Absence
from .serializers import Rendez_vousSerializer 

# Create your views here.


class AbsenceView(viewsets.ModelViewSet):
    """Absence management pour l'ortho dans son agenda"""
    serializer_class = AbsenceSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]
    
    def get_queryset(self):
        queryset = Absence.objects.filter(ortho=self.request.user)
        return queryset

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)

    def get_serializer_context(self):
        return {'ortho':self.request.user}

class Rendez_vousView(viewsets.ModelViewSet):
    """Rendez vous management pour l'ortho dans son agenda"""
    serializer_class = Rendez_vousSerializer
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def get_queryset(self):
        queryset = Rendez_vous.objects.select_related('patient').filter(patient__Patient__ortho=self.request.user)
        return queryset

    def get_serializer_context(self):
        return {'ortho':self.request.user}


