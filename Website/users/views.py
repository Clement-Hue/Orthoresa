from django.shortcuts import render,redirect
from django.contrib.auth import login, authenticate
from django.views.generic import CreateView, FormView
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
#    def inscription_view(request):
#        form_inscription = InscriptionForm(request.POST or None)
#        context = {
#            'form_inscription' : form_inscription 
#        }
#        if form_inscription.is_valid():
#            form_inscription.save()
#            return render(request,'inscription_reussi.html',{})
#        return render(request,'inscription.html',context)

    
def connexion_view(request):
    return render(request,'connexion.html',{})