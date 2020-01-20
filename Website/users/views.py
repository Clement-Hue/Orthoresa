from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import UserSerializer
from .models import User,Patient
from Website.permissions import IsOrtho
from rest_auth.views import LoginView

class PatientView(viewsets.ViewSet):
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def list(self,request):
        queryset = User.objects.filter(is_active=True,Patient__ortho=request.user) 
        serializer= UserSerializer(queryset,many=True)
        return Response(serializer.data)

