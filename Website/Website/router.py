from Ortho_panel.views import AbsenceView,Rendez_vousView,DefaultHoraireView
from users.views import PatientView,OrthoView
from rest_framework import routers


router = routers.DefaultRouter()
router.register(r'ortho/absence',AbsenceView, basename="absence")
router.register(r'ortho/rendez_vous',Rendez_vousView,basename="rendez_vous")
router.register(r'ortho/liste_patient',PatientView,basename='liste_patient')
router.register(r'ortho/DefaultHoraire',DefaultHoraireView,basename='default_horaire')
router.register(r'liste_ortho',OrthoView,basename='liste_ortho')