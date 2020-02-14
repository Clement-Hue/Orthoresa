from django.urls import path,re_path, include
from .views import (HoraireDisponibleView, PriseDeRendezVousView,Rendez_vousPatientListView ,
    Rendez_vousAnnulationView)


urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible"),
    path("rendez_vous/create/",PriseDeRendezVousView.as_view(),name="prise_de_rendezVous"),
    path("rendez_vous/",Rendez_vousPatientListView.as_view(),name="liste_futur_rendezVOus_patient"),
    path("rendez_vous/<int:rdv_id>/annulation/",Rendez_vousAnnulationView.as_view(),name="annulation_rendezVous"),
]
