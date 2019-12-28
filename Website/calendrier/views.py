from django.shortcuts import render
from .utils import Calendrier
from .models import *

# Create your views here.

def home_view(request):
    return render(request,'home.html',{})

def calendrier_view(request):
    context = {}
    context,date = Calendrier.changeMois_view(request, context)
    return render(request,'calendrier.html',context)


