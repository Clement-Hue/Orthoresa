from django import forms
from django.utils.translation import gettext as _
from .models import   Plage_horaire




class Plage_horaireForm(forms.ModelForm):
    debut = forms.DateTimeField(input_formats= ['%H:%M'],widget = forms.DateTimeInput(attrs={
        'type':'time'
    }))  
    fin = forms.DateTimeField(input_formats= ['%H:%M'],widget= forms.DateTimeInput(attrs={
        'type':'time'
    }))    
    class Meta:
        model = Plage_horaire 
        fields = ['debut','fin','jour'] 
