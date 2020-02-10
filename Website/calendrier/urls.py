from django.urls import path,re_path, include
from .views import HoraireDisponibleView


urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible")
]
