from django.shortcuts import render,redirect
from django.contrib.auth import login, authenticate
from django.contrib.auth.views import LoginView
from django.views.generic import CreateView, FormView
from django.contrib import messages
from .models import *
from .form import *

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
    def form_valid(self,form):
        request = self.request
        email = form.cleaned_data.get('username')
        password = form.cleaned_data.get('password')
        user = authenticate(request,username=email,password=password)
        if user is not None:
            login(request,user)
            return redirect('home')

    