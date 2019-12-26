from django import forms

from .models import *

class InscriptionForm(forms.ModelForm):
    password_confirm = forms.CharField(max_length = 300,label='Confirmez votre mot de passe',widget = forms.PasswordInput(attrs={
        'placeholder':'Confrimez votre mot de passe'
    }))
    class Meta:
        model = Users
        fields = '__all__' 
        widgets = {
            'nom': forms.TextInput(attrs={'placeholder':'Entrer votre nom'}),
            'prenom': forms.TextInput(attrs={'placeholder':'Entrer votre prénom'}),
            'email': forms.EmailInput(attrs={'placeholder':'Entrer votre adresse mail'}),
            'adresse': forms.TextInput(attrs={'placeholder':'Entrer votre adresse postale'}),
            'password': forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
        }
        labels={
            'prenom': 'Prénom',
            'password': 'Mot de passe'
        }
    

