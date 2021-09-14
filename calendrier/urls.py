from django.urls import path

from .views import (HoraireDisponibleView, PriseDeRendezVousView,
                    Rendez_vousPatientListView,
                    Rendez_vousAnnulationView, CalendrierJourOuvertView)

urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",HoraireDisponibleView.as_view(),name="heure_disponible"),
    path("rendez_vous/create/",PriseDeRendezVousView.as_view(),name="prise_de_rendezVous"),
    path("rendez_vous/",Rendez_vousPatientListView.as_view(),name="liste_futur_rendezVOus_patient"),
    path("rendez_vous/<int:rdv_id>/annulation/",Rendez_vousAnnulationView.as_view(),name="annulation_rendezVous"),

    path("jour_ouvert/",CalendrierJourOuvertView.as_view(),name="calendrier_jourOuvert"),
]
