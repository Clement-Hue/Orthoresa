from django.shortcuts import render, get_object_or_404
from rest_framework import generics,permissions
from .models import Absence
from .serializers import  AbsenceSerializer
from Website.permissions import IsOrtho

# Create your views here.




class AbsenceView(generics.ListCreateAPIView):
    queryset = Absence.objects.all()
    serializer_class = AbsenceSerializer 
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def perform_create(self, serializer):
        serializer.save(ortho=self.request.user)



