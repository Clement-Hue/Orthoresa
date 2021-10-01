from django.urls import path
from rest_framework.routers import DefaultRouter

from .modules.absence.views import AbsenceViewSet
from .modules.rendez_vous.views import RdvViewSet
from .views import (PatientListeView,
                    PatientActiveListeView,
                    PatientUpdateView, PatientCreateView, PatientActivationView,
                    PatientSupprimeView,
                    AbsenceDetailView,  AbsenceCreateView,
                    AbsenceUpdateView, AbsenceSupprimeView,
                    AbsenceRenewView)
from .modules.parametre.views import ParametreViewSet

defaultRouter = DefaultRouter()
defaultRouter.register(r'rendez-vous', RdvViewSet, basename="rdv")
defaultRouter.register(r'absences', AbsenceViewSet, basename="abs")
defaultRouter.register(r'parametres', ParametreViewSet, basename="parametre")
urlpatterns = [
    path("patient/",PatientListeView.as_view(),name="liste_patient"),
    path("patient/active/",PatientActiveListeView.as_view(),name="liste_patient_active"),
    path("patient/create/",PatientCreateView.as_view(),name="create_patient"),
    path("patient/<int:patient_id>/update/",PatientUpdateView.as_view(),name="update_patient"),
    path("patient/<int:patient_id>/activation/",PatientActivationView.as_view(),name="activation_patient"),
    path("patient/<int:patient_id>/supprime/",PatientSupprimeView.as_view(),name="supprime_patient"),

    path("absence/<int:abs_id>/",AbsenceDetailView.as_view(),name="detail_absence"),
]

urlpatterns += defaultRouter.urls
