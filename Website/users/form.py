from django import forms
from django.contrib.auth.forms import AuthenticationForm, PasswordResetForm
from django.contrib.auth.password_validation import validate_password
from django.utils.translation import gettext as _
from django.contrib.auth import authenticate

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
            'prenom': forms.TextInput(attrs={'autofocus': True,'placeholder':'Entrer le prénom du patient'}),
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
        if password and password_confirm and password != password_confirm:
            raise forms.ValidationError(_('Les mots de passe ne correspondent pas'),code='invalid_password')
        #validate_password(password_confirm)
        return password_confirm 
        
    def clean_email(self):
        email = self.cleaned_data.get('email')
        if User.objects.filter(email = email).exists():
            raise forms.ValidationError(_("l'adresse mail est déjà utilisé"),code='invalid_email')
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


class ConnexionForm(AuthenticationForm): 
    username = forms.EmailField(
        max_length=254,
        widget=forms.EmailInput(attrs={'autofocus': True,'placeholder':'Entrer votre adresse mail'}),
    )
    password = forms.CharField(
        label=("Mot de passe"),
        strip=False,
        widget=forms.PasswordInput(attrs={'placeholder':'Entrer votre mot de passe'}),
    )
    error_messages = {
        'invalid_login': _(
            "l'adresse mail ou le mot de passe est incorrect"
        ),
        'inactive': _("Ce compte n'est pas encore activé"),
    }
 
class PasswordOublieFrom(PasswordResetForm):
    pass