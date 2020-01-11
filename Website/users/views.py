from django.shortcuts import render,redirect
from django.contrib.auth.views import LoginView, LogoutView,PasswordResetView
from django.views.generic import CreateView, FormView
from django.db.models import Q
from .form import InscriptionForm, ConnexionForm, PasswordOublieFrom
from rest_framework import generics,permissions,viewsets
from rest_framework.response import Response
from .serializers import UserSerializer
from .models import User,Patient
from Website.permissions import IsOrtho


class InscriptionView(CreateView):
    form_class = InscriptionForm
    template_name = 'inscription.html'
    def form_valid(self,form):
        form.save()
        return render(self.request,'inscription_reussi.html',{})

class ConnexionView(LoginView):
    form_class = ConnexionForm
    template_name = 'connexion.html'
    
class DeconnexionView(LogoutView):
    template_name = 'Deconnexion.html'

class MotDePasseOublieView(PasswordResetView):
    from_class = PasswordOublieFrom
    template_name = 'ResetPassword/reset_password.html'


class PatientView(viewsets.ViewSet):
    permission_classes  = [permissions.IsAuthenticated & IsOrtho]

    def list(self,request):
        queryset = User.objects.filter(is_active=True,Patient__ortho=request.user) 
        serializer= UserSerializer(queryset,many=True)
        return Response(serializer.data)


