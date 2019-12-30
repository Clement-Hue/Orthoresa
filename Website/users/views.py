from django.shortcuts import render,redirect
from django.contrib.auth.views import LoginView, LogoutView,PasswordResetView
from django.views.generic import CreateView, FormView
from .form import InscriptionForm, ConnexionForm, PasswordOublieFrom

# Create your views here.

class InscriptionView(CreateView):
    form_class = InscriptionForm
    template_name = 'inscription.html'
    def form_valid(self,form):
        request = self.request
        form.save()
        return render(request,'inscription_reussi.html',{})

class ConnexionView(LoginView):
    form_class = ConnexionForm
    template_name = 'connexion.html'
    
class DeconnexionView(LogoutView):
    template_name = 'Deconnexion.html'

class MotDePasseOublieView(PasswordResetView):
    from_class = PasswordOublieFrom
    template_name = 'ResetPassword/reset_password.html'