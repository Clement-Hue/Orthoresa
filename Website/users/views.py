from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from rest_framework.generics import (ListCreateAPIView,RetrieveUpdateDestroyAPIView,)
from .serializers import UserSerializer,OrthoSerializer
from .models import User,Patient
from Website.permissions import IsOrtho,IsOwnerProfileOrReadOnly
from rest_auth.views import LoginView

class PatientView(viewsets.ViewSet):
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def list(self,request):
        queryset = User.objects.filter(is_active=True,Patient__ortho=request.user) 
        serializer= UserSerializer(queryset,many=True)
        return Response(serializer.data)


class OrthoView(viewsets.ViewSet):
    permission_classes  = [permissions.AllowAny]

    def list(self,request):
        queryset = User.objects.filter(is_ortho=True)
        serializer= OrthoSerializer(queryset,many=True)
        return Response(serializer.data)


class UserProfileListCreateView(ListCreateAPIView):
    queryset=User.objects.all()
    serializer_class=UserSerializer
    permission_classes=[permissions.IsAuthenticated]

    def perform_create(self, serializer):
        user=self.request.user
        serializer.save(user=user)


class userProfileDetailView(RetrieveUpdateDestroyAPIView):
    queryset=User.objects.all()
    serializer_class=UserSerializer
    permission_classes=[IsOwnerProfileOrReadOnly,permissions.IsAuthenticated]