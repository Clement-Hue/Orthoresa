from django.shortcuts import render
from .models import *
import calendar
import datetime
from calendar import HTMLCalendar
from django.utils.safestring import mark_safe

# Create your views here.

def home_view(request):
    return render(request,'home.html',{})

def calendrier_view(request):
    d = datetime.date.today()
    cal = HTMLCalendar()
    html_calendar = cal.formatmonth(d.year, d.month, withyear=True)
    context =  {'calendrier': mark_safe(html_calendar)}
    return render(request,'calendrier.html',context)