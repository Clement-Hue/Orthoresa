from django.urls import path
from rest_framework.routers import DefaultRouter

from .modules.absence.views import AbsenceViewSet
from .modules.patient.views import PatientViewSet
from .modules.rendez_vous.views import RdvViewSet
from .views import PatientUpdateView

from .modules.parametre.views import ParametreViewSet

defaultRouter = DefaultRouter()
defaultRouter.register(r'rendez-vous', RdvViewSet, basename="rdv")
defaultRouter.register(r'absences', AbsenceViewSet, basename="abs")
defaultRouter.register(r'parametres', ParametreViewSet, basename="parametre")
defaultRouter.register(r'patients', PatientViewSet, basename="patient")

urlpatterns = defaultRouter.urls
