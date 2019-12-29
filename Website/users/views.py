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

class ConnexionView(FormView):
    form_class = ConnexionForm
    template_name = 'connexion.html'
    success_url = 'home'
    
def connexion_view(request):
    form = ConnexionForm(request.POST or None)
    context ={ 'form': form}
    if form.is_valid():
        email = form.cleaned_data.get('email')
        password = form.cleaned_data.get('password')
        user = authenticate(request,username=email,password=password)
        if user is not None:
            login(request,user)
            return redirect('home')

    return render(request,'connexion.html',context)