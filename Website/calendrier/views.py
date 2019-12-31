from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.generic import TemplateView
from django.utils.decorators import method_decorator
from .utils import Calendrier
from .models import *
from .form import DisponibiliteForm, PausesForm


@method_decorator(login_required , name='dispatch')
class CalendrierView(TemplateView):
    template_name = 'calendrier.html'
    form_classes = {
        'form_disponibilite' : DisponibiliteForm,
        'form_pauses' : PausesForm,
    }







@login_required
def calendrier_view(request):
    form_disponibilite = DisponibiliteForm()
    form_pauses = PausesForm()
    if request.method == 'POST':
        if 'pauses_submit' in request.POST:
            form_pauses = PausesForm(request.POST)
            if form_pauses.is_valid():
                form_pauses.save()
        elif 'disponibilite_submit' in request.POST:
            form_disponibilite = DisponibiliteForm(request.POST)
            if form_disponibilite.is_valid():
                form_disponibilite.save()
    context = {
        'form_disponibilite': form_disponibilite,
        'form_pauses':form_pauses,
        }
    context,date = Calendrier.changeMois_view(request, context)
    return render(request,'calendrier.html',context)


