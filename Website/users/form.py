from django import forms
from django.contrib.auth.forms import UserCreationForm

from .models import *

class InscriptionForm(UserCreationForm):
    password2 = forms.CharField(label= 'Confirmation du mot de passe', widget=forms.PasswordInput(attrs={'placeholder':'Confrimez votre mot de passe'}))
#    }))
    #class Meta:
#        widgets = {
#            'nom': forms.TextInput(attrs={'placeholder':'Entrer votre nom'}),
#            'prenom': forms.TextInput(attrs={'placeholder':'Entrer votre prénom'}),
#            'email': forms.EmailInput(attrs={'placeholder':'Entrer votre adresse mail'}),
#            'password': forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
#        }
#        labels={
#            'prenom': 'Prénom',
#            'password': 'Mot de passe'
#        }
#    

