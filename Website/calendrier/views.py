from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.generic import TemplateView
from django.utils.decorators import method_decorator
from rest_framework import generics,permissions
from .utils import Calendrier
from .models import Rendez_vous 
from .serializers import Rendez_vousSerializer
from users.models import User


@method_decorator(login_required , name='dispatch')
class CalendrierView(TemplateView):
    template_name = 'calendrier.html'
    def get_context_data(self):
        context ={}
        context,date = Calendrier.changeMois_view(self.request, context) 
        return context


        

class Rendez_vousView(generics.ListCreateAPIView):
    queryset = Rendez_vous.objects.all()
    serializer_class = Rendez_vousSerializer 
    permission_classes  = [permissions.IsAuthenticated]









