from Ortho_panel.views import AbsenceView,Rendez_vousView,HoraireView
from users.views import ListPatientAgendaView,PatientManagementView,ListOrthoView,UserRegistrationView,PasswordResetView
from rest_framework import routers


router = routers.DefaultRouter()
router.register(r'ortho/absence',AbsenceView, basename="absence")
router.register(r'ortho/rendez_vous',Rendez_vousView,basename="rendez_vous")
router.register(r'ortho/agenda/liste_patient',ListPatientAgendaView,basename='liste_patient')
router.register(r'ortho/patient_management',PatientManagementView,basename='patient_management')
router.register(r'liste_ortho',ListOrthoView,basename='liste_ortho')
router.register(r'user/password',PasswordResetView,basename='password')
router.register(r'user/registration',UserRegistrationView,basename='inscription')