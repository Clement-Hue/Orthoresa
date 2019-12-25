from django.shortcuts import render
from .models import *
from .form import *

# Create your views here.

def inscription_view(request):
    form = InscriptionForm()
    if request.method == 'POST':
        form = InscriptionForm(request.POST)
        if form.is_valid():
            Users.objects.create(**form.cleaned_data)
    context = {
        'form' : form
    }

    return render(request,'inscription.html',context)
    
def connexion_view(request):
    template_name  = 'connexion.html'
    return render(request,template_name,{})