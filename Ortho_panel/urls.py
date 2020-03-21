from django.urls import path,re_path, include
from .views import (ParametreListView,ParametreUpdateView ,PatientListeView, PatientActiveListeView,
    PatientUpdateView,PatientCreateView, PatientActivationView, PatientSupprimeView, PatientNonActiveAlertView,
    AbsenceDetailView, AbsenceListeView, AbsenceCreateView, AbsenceUpdateView, AbsenceSupprimeView ,
    Rendez_vousListeView,Rendez_vousNonConfirmeAlertView,Rendez_vousDetailView,Rendez_vousCreateView, Rendez_vousUpdateView,
    Rendez_vousSupprimeView)


urlpatterns = [
    path("patient/",PatientListeView.as_view(),name="liste_patient"),
    path("patient/active/",PatientActiveListeView.as_view(),name="liste_patient_active"),
    path("patient/alert_nonActive/",PatientNonActiveAlertView.as_view(),name="alert_patient_nonActive"),
    path("patient/create/",PatientCreateView.as_view(),name="create_patient"),
    path("patient/<int:patient_id>/update/",PatientUpdateView.as_view(),name="update_patient"),
    path("patient/<int:patient_id>/activation/",PatientActivationView.as_view(),name="activation_patient"),
    path("patient/<int:patient_id>/supprime/",PatientSupprimeView.as_view(),name="supprime_patient"),

    path("absence/create/",AbsenceCreateView.as_view(),name="create_absence"),
    path("absence/<int:abs_id>/",AbsenceDetailView.as_view(),name="detail_absence"),
    path("absence/<int:abs_id>/update/",AbsenceUpdateView.as_view(),name="update_absence"),
    path("absence/<int:abs_id>/supprime/",AbsenceSupprimeView.as_view(),name="supprime_absence"),
    path("absence/<str:dateDebut>/<str:dateFin>/",AbsenceListeView.as_view(),name="liste_absence"),

    path("rendez_vous/create/",Rendez_vousCreateView.as_view(),name="create_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/",Rendez_vousDetailView.as_view(),name="detail_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/update/",Rendez_vousUpdateView.as_view(),name="update_rendez_vous"),
    path("rendez_vous/<int:rdv_id>/supprime/",Rendez_vousSupprimeView.as_view(),name="supprime_rendez_vous"),
    path("rendez_vous/alert_nonConfirme/",Rendez_vousNonConfirmeAlertView.as_view(),name="alert_rdv_nonConfirme"),
    path("rendez_vous/<str:dateDebut>/<str:dateFin>/",Rendez_vousListeView.as_view(),name="liste_rendez_vous"),

    path("parametre/",ParametreListView.as_view(),name="liste_parametre"),
    path("parametre/update/",ParametreUpdateView.as_view(),name="update_parametre")
]
