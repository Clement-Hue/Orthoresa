from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions,viewsets
from .models import Absence
from .serializers import  AbsenceSerializer
from Website.permissions import IsOrtho
from .models import Rendez_vous 
from .serializers import Rendez_vousSerializer 

# Create your views here.


class AbsenceView(viewsets.ModelViewSet):
    queryset = Absence.objects.all()
    serializer_class = AbsenceSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)

class Rendez_vousView(viewsets.ModelViewSet):
    queryset = Rendez_vous.objects.all()
    serializer_class = Rendez_vousSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]



