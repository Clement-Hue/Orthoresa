from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.generic import TemplateView
from django.utils.decorators import method_decorator
from .utils import Calendrier
from .models import *


@method_decorator(login_required , name='dispatch')
class CalendrierView(TemplateView):
    template_name = 'calendrier.html'
    def get_context_data(self):
        context ={}
        context,date = Calendrier.changeMois_view(self.request, context) 
        return context


        









