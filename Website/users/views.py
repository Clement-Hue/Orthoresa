from django.shortcuts import render,redirect
from .models import *
from .form import *

# Create your views here.

def inscription_view(request):
    form_inscription = InscriptionForm(request.POST or None)
    context = {
        'form_inscription' : form_inscription 
    }
    if form_inscription.is_valid():
        form_inscription.save()
        return render(request,'inscription_reussi.html',{})
    return render(request,'inscription.html',context)

    
def connexion_view(request):
    return render(request,'connexion.html',{})