from django.urls import path

from Ortho_panel.controllers.absence import AbsenceListeView, AbsenceDetailView, \
    AbsenceCreateView, \
    AbsenceUpdateView, AbsenceSupprimeView, AbsenceRenewView
from Ortho_panel.controllers.parametre_ortho import ParametreListView, \
    ParametreUpdateView
from Ortho_panel.controllers.patient import PatientListeView, \
    PatientActiveListeView, \
    PatientActivationView, PatientCreateView, PatientSupprimeView, \
    PatientUpdateView
from Ortho_panel.controllers.rendez_vous import (RendezVousListeView,
                                                 RendezVousDetailView,
                                                 RendezVousCreateView,
                                                 RendezVousUpdateView,
                                                 RendezVousSupprimeView,
                                                 RendezVousRenewView)

urlpatterns = [
    path("patient/", PatientListeView.as_view(), name="liste_patient"),
    path("patient/active/", PatientActiveListeView.as_view(),
         name="liste_patient_active"),
    path("patient/create/", PatientCreateView.as_view(), name="create_patient"),
    path("patient/<int:patient_id>/update/", PatientUpdateView.as_view(),
         name="update_patient"),
    path("patient/<int:patient_id>/activation/",
         PatientActivationView.as_view(),
         name="activation_patient"),
    path("patient/<int:patient_id>/supprime/", PatientSupprimeView.as_view(),
         name="supprime_patient"),

    path("absence/create/", AbsenceCreateView.as_view(), name="create_absence"),
    path("absence/<int:abs_id>/", AbsenceDetailView.as_view(),
         name="detail_absence"),
    path("absence/<int:abs_id>/renew/", AbsenceRenewView.as_view(),
         name="renouvel_absence"),
    path("absence/<int:abs_id>/update/", AbsenceUpdateView.as_view(),
         name="update_absence"),
    path("absence/<int:abs_id>/supprime/", AbsenceSupprimeView.as_view(),
         name="supprime_absence"),
    path("absence/<str:date_debut>/<str:date_fin>/", AbsenceListeView.as_view(),
         name="liste_absence"),

    path("rendez_vous/create/", RendezVousCreateView.as_view(),
         name="create_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/", RendezVousDetailView.as_view(),
         name="detail_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/renew/", RendezVousRenewView.as_view(),
         name="renouvel_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/update/", RendezVousUpdateView.as_view(),
         name="update_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/supprime/", RendezVousSupprimeView.as_view(),
         name="supprime_rendez_vous"),
    path("rendez_vous/<str:date_debut>/<str:date_fin>/",
         RendezVousListeView.as_view(),
         name="liste_rendez_vous"),

    path("parametre/", ParametreListView.as_view(), name="liste_parametre"),
    path("parametre/update/", ParametreUpdateView.as_view(),
         name="update_parametre")
]
