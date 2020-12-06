from django.urls import path

from calendrier.controllers.prise_rdv import (HoraireDisponibleView,
                                              PriseDeRendezVousView,
                                              RendezVousPatientListView,
                                              RendezVousAnnulationView,
                                              CalendrierJourOuvertView)

urlpatterns = [
    path("heureDisponible/<int:annee>/<int:mois>/<int:jour>/",
         HoraireDisponibleView.as_view(),
         name="heure_disponible"),
    path("rendez_vous/create/", PriseDeRendezVousView.as_view(),
         name="prise_de_rendezVous"),
    path("rendez_vous/", RendezVousPatientListView.as_view(),
         name="liste_futur_rendezVOus_patient"),
    path("rendez_vous/<int:rdv_id>/annulation/",
         RendezVousAnnulationView.as_view(),
         name="annulation_rendezVous"),

    path("jour_ouvert/", CalendrierJourOuvertView.as_view(),
         name="calendrier_jourOuvert"),
]
