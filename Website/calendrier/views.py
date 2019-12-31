from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.generic import TemplateView
from .utils import Calendrier
from .models import *
from .form import DisponibiliteForm, PausesForm


class CalendrierView(TemplateView):
    tempalte_name = 'calendrier.html'
    def get_context_data(self):
        context,date = Calendrier.changeMois_view(request, context)
        return context



@login_required
def calendrier_view(request):
    form_disponibilite = DisponibiliteForm(request.POST or None)
    form_pauses = PausesForm(request.POST or None)
    context = {
        'form_disponibilite': form_disponibilite,
        'form_pauses':form_pauses,
        }
    context,date = Calendrier.changeMois_view(request, context)
    return render(request,'calendrier.html',context)


