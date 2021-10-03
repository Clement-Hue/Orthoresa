from django.urls import path
from rest_framework.routers import DefaultRouter

from .modules.absence.views import AbsenceViewSet
from .modules.patient.views import PatientViewSet
from .modules.rendez_vous.views import RdvViewSet
from .views import (PatientListeView,
                    PatientActiveListeView,
                    PatientUpdateView, PatientCreateView, PatientActivationView,
                    PatientSupprimeView)
from .modules.parametre.views import ParametreViewSet

defaultRouter = DefaultRouter()
defaultRouter.register(r'rendez-vous', RdvViewSet, basename="rdv")
defaultRouter.register(r'absences', AbsenceViewSet, basename="abs")
defaultRouter.register(r'parametres', ParametreViewSet, basename="parametre")
defaultRouter.register(r'patients', PatientViewSet, basename="patient")
urlpatterns = [
    path("patient/create/", PatientCreateView.as_view(), name="create_patient"),
    path("patient/<int:patient_id>/update/", PatientUpdateView.as_view(),
         name="update_patient"),
    path("patient/<int:patient_id>/supprime/", PatientSupprimeView.as_view(),
         name="supprime_patient"),
]

urlpatterns += defaultRouter.urls
