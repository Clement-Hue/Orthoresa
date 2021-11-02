from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from api.modules.event.absence.views import AbsenceViewSet
from api.modules.event.rendez_vous.views import RdvViewSet
from .modules.authentication.views import AuthViewSet
from .modules.ortho.views import OrthoViewSet
from .modules.parametre.views import ParametreViewSet
from .modules.patient.views import PatientViewSet
from .modules.reservation.views import ReservationViewSet
from .modules.user.views import UserViewSet

defaultRouter = DefaultRouter()
defaultRouter.register(r'rendez-vous', RdvViewSet, basename="rdv")
defaultRouter.register(r'absences', AbsenceViewSet, basename="abs")
defaultRouter.register(r'parametres', ParametreViewSet, basename="parametre")
defaultRouter.register(r'patients', PatientViewSet, basename="patient")
defaultRouter.register(r'orthos', OrthoViewSet, basename="ortho")
defaultRouter.register(r'users', UserViewSet, basename="user")
defaultRouter.register(r'auth', AuthViewSet, basename="auth")
defaultRouter.register(r'reservations', ReservationViewSet,
                       basename="reservation")

urlpatterns = defaultRouter.urls + [
    path('auth/refresh/', TokenRefreshView.as_view(), name='auth-refresh'),
]
