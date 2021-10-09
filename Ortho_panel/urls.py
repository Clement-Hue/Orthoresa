from rest_framework.routers import DefaultRouter

from .modules.absence.views import AbsenceViewSet
from .modules.ortho.views import OrthoViewSet
from .modules.patient.views import PatientViewSet
from .modules.rendez_vous.views import RdvViewSet

from .modules.parametre.views import ParametreViewSet

defaultRouter = DefaultRouter()
defaultRouter.register(r'rendez-vous', RdvViewSet, basename="rdv")
defaultRouter.register(r'absences', AbsenceViewSet, basename="abs")
defaultRouter.register(r'parametres', ParametreViewSet, basename="parametre")
defaultRouter.register(r'patients', PatientViewSet, basename="patient")
defaultRouter.register(r'orthos', OrthoViewSet, basename="ortho")

urlpatterns = defaultRouter.urls
