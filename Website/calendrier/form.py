from django import forms
from django.utils.translation import gettext as _
from .models import  Jour_disponible, Plage_horaire


class Jour_disponibleForm(forms.ModelForm):
    class Meta:
        model = Jour_disponible
        fields = '__all__'


class Plage_horaireForm(forms.ModelForm):
    debut = forms.DateTimeField(input_formats= ['%H:%M'],widget = forms.DateTimeInput(attrs={
        'type':'time'
    }))  
    fin = forms.DateTimeField(input_formats= ['%H:%M'],widget= forms.DateTimeInput(attrs={
        'type':'time'
    }))    
    class Meta:
        model = Plage_horaire 
        fields = '__all__' 
