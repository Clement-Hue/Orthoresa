from django.urls import path,re_path, include
from .views import HoraireDisponibleView, PriseDeRendezVousView


urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible"),
    path("rendez_vous/",PriseDeRendezVousView.as_view(),name="prise_de_rendezVous")
]
