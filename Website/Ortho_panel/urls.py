from django.urls import path,re_path, include
from .views import HoraireView, HoraireUpdateView, ListePatientDetailsView, ListePatientActive,\
   ChangePatientDetailsView 


urlpatterns = [
    path("liste_patient_details/",ListePatientDetailsView.as_view(),name="liste_patient_details"),
    path("liste_patient_active/",ListePatientActive.as_view(),name="liste_patient_active"),
    path("change_patient_details/",ChangePatientDetailsView.as_view(),name="change_patient_details"),
    path("Horaire/Update/",HoraireUpdateView.as_view(),name="horaire_update"),
    path("Horaire/",HoraireView.as_view(),name="horaire")
]
