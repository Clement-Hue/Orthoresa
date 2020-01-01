from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.generic import TemplateView
from django.utils.decorators import method_decorator
from .utils import Calendrier
from .models import *
from .form import Jour_disponibleForm, Plage_horaireForm


@method_decorator(login_required , name='dispatch')
class CalendrierView(TemplateView):
    template_name = 'calendrier.html'
    def get_context_data(self):
        form_classes = {
            'form_jourDisponible' : Jour_disponibleForm,
            'form_plageHoraire' : Plage_horaireForm,
        }
        context = form_classes
        context,date = Calendrier.changeMois_view(self.request, context) 
        return context

    def post(self,request):
        if 'plageHoraire_submit' in request.POST:
            form_plageHoraire = Plage_horaireForm(request.POST)
            if form_plageHoraire.is_valid():
                form_plageHoraire.save()
        elif 'jourDispo_submit' in request.POST:
            form_jourDisponible= Jour_disponibleForm(request.POST)
            if form_jourDisponible.is_valid():
                form_jourDisponible.save()
        return render(request,self.template_name,self.get_context_data())
        









