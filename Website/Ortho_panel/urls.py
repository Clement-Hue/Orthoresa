from django.urls import path
from .views import *

urlpatterns = [
    path('ListePatient/',listePatient_view,name='liste_patient'),
]
