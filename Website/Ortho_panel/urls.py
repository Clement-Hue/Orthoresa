from django.urls import path, include
from rest_framework import routers
from .api import RendezVousViewset
from .views import *

router = routers.DefaultRouter()
router.register(r'Agenda/',RendezVousViewset,basename='agenda')

urlpatterns = [
    path('ListePatient/',listePatientView.as_view(),name='liste_patient'),
    #path('',include(router.urls))
    path('Agenda',agenda_view,name='agenda'),
]
