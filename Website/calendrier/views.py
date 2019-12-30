from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from .utils import Calendrier
from .models import *



@login_required
def calendrier_view(request):
    context = {}
    context,date = Calendrier.changeMois_view(request, context)
    return render(request,'calendrier.html',context)


