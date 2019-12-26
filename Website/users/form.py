from django import forms

from .models import *

class InscriptionForm(forms.ModelForm):
    class Meta:
        model = Users
        fields = ['nom','prenom','email','adresse','password'] 
        widgets = {
            'nom': forms.TextInput(attrs={'placeholder':'Entrer votre nom'}),
            'prenom': forms.TextInput(attrs={'placeholder':'Entrer votre prénom'}),
            'email': forms.EmailInput(attrs={'placeholder':'Entrer votre adresse mail'}),
            'adresse': forms.TextInput(attrs={'placeholder':'Entrer votre adresse postale'}),
            'password': forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
        }
