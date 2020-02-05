from Ortho_panel.views import AbsenceView,Rendez_vousView,HoraireView,PatientManagementView
from rest_framework import routers


router = routers.DefaultRouter()
router.register(r'ortho/absence',AbsenceView, basename="absence")
router.register(r'ortho/rendez_vous',Rendez_vousView,basename="rendez_vous")
router.register(r'ortho/patient_management',PatientManagementView,basename='patient_management')