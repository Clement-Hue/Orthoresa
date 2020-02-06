from Ortho_panel.views import Rendez_vousView
from rest_framework import routers


router = routers.DefaultRouter()
router.register(r'ortho/rendez_vous',Rendez_vousView,basename="rendez_vous")