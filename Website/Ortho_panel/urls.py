from django.urls import path
from .views import *

urlpatterns = [
    path('ListePatient/',listePatientView.as_view(),name='liste_patient'),
    path('Agenda',agenda_view,name='agenda'),
    path('ajax/ajout_rendezVous',ajout_rendezVous,name='ajout_rendezVous'),
]
