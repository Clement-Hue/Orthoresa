from django.urls import path

from .views import (HoraireDisponibleView,
                    Rendez_vousAnnulationView, CalendrierJourOuvertView)

urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible"),
    path("rendez_vous/<int:rdv_id>/annulation/",Rendez_vousAnnulationView.as_view(),name="annulation_rendezVous"),

    path("jour_ouvert/",CalendrierJourOuvertView.as_view(),name="calendrier_jourOuvert"),
]
