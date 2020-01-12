from Ortho_panel.views import AbsenceView,Rendez_vousView
from users.views import PatientView
from rest_framework import routers

router = routers.DefaultRouter()
router.register('ortho/absence',AbsenceView, basename="absence")
router.register('ortho/rendez_vous',Rendez_vousView,basename="rendez_vous")
router.register('ortho/liste_patient',PatientView,basename='liste_patient')