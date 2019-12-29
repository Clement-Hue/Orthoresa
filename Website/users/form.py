from django import forms
from django.contrib.auth.forms import UserCreationForm

from .models import User

class InscriptionForm(forms.ModelForm):
    password_confirm = forms.CharField(label='Mot de passe confirmation', widget= forms.PasswordInput(
        attrs={'placeholder':'Confirmez votre mot de passe'}
    ))
    class Meta:
        model = User
        fields = ['prenom','nom','email','numero_tel','password'] 
        widgets = {
            'nom': forms.TextInput(attrs={'placeholder':'Entrer le nom du patient'}),
            'prenom': forms.TextInput(attrs={'placeholder':'Entrer le prénom du patient'}),
            'numero_tel': forms.TextInput(attrs={'placeholder':'Entrer votre numéro de téléphone'}),
            'email': forms.EmailInput(attrs={'placeholder':'Entrer votre adresse mail'}),
            'password': forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
        }
        labels={
            'prenom': 'Prénom du patient',
            'nom':'Nom du patient',
            'numero_tel':'Téléphone',
            'password': 'Mot de passe'
        }

    def clean_password_confirm(self):
        password= self.cleaned_data.get('password')
        password_confirm = self.cleaned_data.get('password_confirm')
        if password != password_confirm:
            raise forms.ValidationError('Les mots de passe ne correspondent pas')
        return password
        
    def clean_email(self):
        email = self.cleaned_data.get('email')
        if User.objects.filter(email = email).exists():
            raise forms.ValidationError("l'adresse mail est déjà utilisé")
        return email

    def clean_numero_tel(self):
        numero_tel = self.cleaned_data.get('numero_tel')
        numero_tel = numero_tel.replace(' ','')
        return numero_tel
    
    def save(self,commit=True):
        user = super(InscriptionForm,self).save(commit=False)
        user.set_password(self.cleaned_data.get('password'))
        if commit:
            user.save()
        return user


class ConnexionForm(forms.ModelForm):
    class Meta:
        model = User
        fields = ['email','password']
        widgets = {
            'email': forms.EmailInput(attrs={'placeholder':'Entrer votre adresse mail'}),
            'password': forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
        }
        labels={
            'password': 'Mot de passe'
        }
