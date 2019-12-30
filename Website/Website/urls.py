"""Website URL Configuration

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/3.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from calendrier.views import * 
from users.views import *
from Ortho_panel.views import *

urlpatterns = [
    path('admin/', admin.site.urls),
    path('',home_view,name= 'home'),
    path('Inscription/',InscriptionView.as_view(),name='Inscription'),
    path('Connexion/',ConnexionView.as_view(),name='Connexion'),
    path('Deconnexion/',DeconnexionView.as_view(),name='Deconnexion'),
    path('MotDePasse_perdue/',MotDePasseOublieView.as_view(),name='ResetPassword'),
    path('Rendez_vous/',calendrier_view,name='calendrier'),
    path('ListePatient/',listePatient_view,name='liste_patient'),
]
