from django.shortcuts import render,redirect
from django.contrib.auth.views import LoginView, LogoutView,PasswordResetView
from django.views.generic import CreateView, FormView
from .form import InscriptionForm, ConnexionForm, PasswordOublieFrom
from rest_framework import generics,permissions
from .serializers import UserSerializer
from .models import User

# Create your views here.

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


class PatientView(generics.ListAPIView):
    queryset = User.objects.exclude(is_ortho=True)
    serializer_class = UserSerializer 
    permission_classes  = [permissions.IsAuthenticated]
