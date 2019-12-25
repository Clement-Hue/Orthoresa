from django import forms

from .models import *

class InscriptionForm(forms.Form):
    nom = forms.CharField(max_length=20)
    prenom = forms.CharField(max_length=20)
    email = forms.EmailField()
    adresse = forms.CharField(max_length=100)
    password = forms.CharField(max_length=300,label='Mot de passe',
                                widget = forms.TextInput(attrs= {'placeholder':'Entrer votre mot de passe',
                                                                  'type':'password'})
                                   )

