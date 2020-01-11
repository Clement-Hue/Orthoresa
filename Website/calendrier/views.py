from django.shortcuts import render
from rest_framework import generics,permissions
from Website.permissions import IsOrtho
from .models import Rendez_vous 
from .serializers import Rendez_vousSerializer


        

class Rendez_vousView(generics.ListCreateAPIView):
    queryset = Rendez_vous.objects.all()
    serializer_class = Rendez_vousSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]









