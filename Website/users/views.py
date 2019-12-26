from django.shortcuts import render
from .models import *
from .form import *

# Create your views here.

def inscription_view(request):
    form_inscription = InscriptionForm(request.POST or None)
    if form_inscription.is_valid():
        form_inscription.save()
    context = {
        'form_inscription' : form_inscription 
    }
    return render(request,'inscription.html',context)
    
def connexion_view(request):
    template_name  = 'connexion.html'
    return render(request,template_name,{})