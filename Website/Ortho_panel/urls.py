from django.urls import path,re_path, include
from .views import (HoraireView, HoraireUpdateView, PatientListeView, PatientActiveListeView,
    PatientUpdateView, PatientActivationView, PatientSupprimeView,
    AbsenceDetailView, AbsenceListeView, AbsenceCreateView, AbsenceUpdateView, AbsenceSupprimeView )


urlpatterns = [
    path("patient/active/",PatientActiveListeView.as_view(),name="liste_patient_active"),
    path("patient/",PatientListeView.as_view(),name="liste_patient"),
    path("patient/<int:patient_id>/update/",PatientUpdateView.as_view(),name="update_patient"),
    path("patient/<int:patient_id>/activation/",PatientActivationView.as_view(),name="activation_patient"),
    path("patient/<int:patient_id>/supprime/",PatientSupprimeView.as_view(),name="supprime_patient"),

    path("absence/",AbsenceListeView.as_view(),name="liste_absence"),
    path("absence/create/",AbsenceCreateView.as_view(),name="create_absence"),
    path("absence/<int:abs_id>/",AbsenceDetailView.as_view(),name="detail_absence"),
    path("absence/<int:abs_id>/update/",AbsenceUpdateView.as_view(),name="update_absence"),
    path("absence/<int:abs_id>/supprime/",AbsenceSupprimeView.as_view(),name="supprime_absence"),

    path("Horaire/Update/",HoraireUpdateView.as_view(),name="horaire_update"),
    path("Horaire/",HoraireView.as_view(),name="horaire")
]
