from django import forms
from django.utils.translation import gettext as _
from .models import  Disponibilite_journaliere, Pause


class DisponibiliteForm(forms.ModelForm):
    class Meta:
        model = Disponibilite_journaliere
        fields = '__all__'


class PausesForm(forms.ModelForm):
    class Meta:
        model = Pause
        fields = '__all__'