from django.urls import path
from .views import *

urlpatterns = [
    path('ListePatient/',listePatientView.as_view(),name='liste_patient'),
    path('Agenda',AgendaView.as_view(),name='agenda'),
]
