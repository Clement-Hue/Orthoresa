from django.shortcuts import render
from .models import *

# Create your views here.

def inscription_view(request):
    template_name  = 'inscription.html'
    return render(request,template_name,{})
    
def connexion_view(request):
    template_name  = 'connexion.html'
    return render(request,template_name,{})