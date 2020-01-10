from django.urls import path
from .views import *

urlpatterns = [
    path('Inscription/',InscriptionView.as_view(),name='Inscription'),
    path('Connexion/',ConnexionView.as_view(),name='Connexion'),
    path('Recovery/',MotDePasseOublieView.as_view(),name='ResetPassword'),
    path('Deconnexion/',DeconnexionView.as_view(),name='Deconnexion'),
    path('patients',PatientView.as_view(),name='patient')
]
