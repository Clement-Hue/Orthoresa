from django.urls import path,re_path, include
from .views import HoraireDisponibleView, PriseDeRendezVousVIew


urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible"),
    path("rendez_vous/",PriseDeRendezVousVIew.as_view(),name="prise_de_rendezVous")
]
